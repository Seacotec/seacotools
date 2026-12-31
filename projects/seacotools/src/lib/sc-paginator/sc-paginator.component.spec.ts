import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScPageChange, ScPaginatorComponent } from './sc-paginator.component';

@Component({
  imports: [ScPaginatorComponent],
  template: `
    <sc-paginator
      [total]="total"
      [limit]="limit"
      [currentPage]="currentPage"
      [pageSizeOptions]="[10, 25, 50]"
      [siblings]="siblings"
      (changePage)="pageChanges.push($event)"
      (limitChange)="limitChanges.push($event)"
    />
  `,
})
class HostComponent {
  total = 240;
  limit = 10;
  currentPage = 1;
  siblings = 1;
  pageChanges: ScPageChange[] = [];
  limitChanges: number[] = [];
}

@Component({
  imports: [ScPaginatorComponent],
  template: `<sc-paginator
    [total]="100"
    [(currentPage)]="page"
    [(limit)]="limit"
    [pageSizeOptions]="[10, 20]"
    (changePage)="record($event)"
  />`,
})
class TwoWayHostComponent {
  page = 1;
  limit = 10;
  records: { page: number; limit: number; skip: number }[] = [];

  record({ skip }: ScPageChange): void {
    this.records.push({ page: this.page, limit: this.limit, skip });
  }
}

describe('ScPaginatorComponent', () => {
  let fixture: ComponentFixture<HostComponent | TwoWayHostComponent>;
  let host: HostComponent;

  function setup(values: Partial<HostComponent> = {}): void {
    const hostFixture = TestBed.createComponent(HostComponent);
    fixture = hostFixture;
    host = hostFixture.componentInstance;
    update(values);
  }

  function update(values: Partial<HostComponent>): void {
    Object.assign(host, values);
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
  }

  const element = (): HTMLElement => fixture.nativeElement;
  const text = () => element().textContent!.replace(/\s+/g, ' ').trim();
  const activePage = () => element().querySelector('[aria-current="page"]')?.textContent?.trim();
  const pageList = () => Array.from(element().querySelectorAll('nav div > *'), (item) => item.textContent!.trim());
  const select = () => element().querySelector('select')!;
  const shownSize = () => select().selectedOptions[0].textContent!.trim();

  function click(label: string): void {
    element().querySelector<HTMLButtonElement>(`[aria-label="${label}"]`)!.click();
    fixture.detectChanges();
  }

  function chooseSize(size: number): void {
    select().value = String(size);
    select().dispatchEvent(new Event('change'));
    fixture.detectChanges();
  }

  describe('when the parent does not pass the page back', () => {
    it('keeps the page when total changes', () => {
      setup();
      click('Page 3');
      update({ total: 241 });
      expect(activePage()).toBe('3');
    });

    it('keeps the rows per page when total changes', () => {
      setup();
      chooseSize(25);
      update({ total: 241 });
      expect(shownSize()).toBe('25');
      expect(text()).toContain('1–25 of 241');
    });

    it('returns to the page after total was 0 during a reload', () => {
      setup();
      click('Page 4');
      update({ total: 0 });
      expect(text()).toContain('No results');
      update({ total: 240 });
      expect(activePage()).toBe('4');
    });
  });

  describe('inputs', () => {
    it('follows the page and limit of the parent without emitting', () => {
      setup();
      update({ currentPage: 7 });
      expect(activePage()).toBe('7');
      update({ limit: 50 });
      expect(activePage()).toBe('5');
      expect(host.pageChanges).toEqual([]);
    });

    it('shows a page that was set before the total is known', () => {
      setup({ currentPage: 5, total: 0 });
      update({ total: 240 });
      expect(activePage()).toBe('5');
    });

    it('lists a limit that is not one of the options', () => {
      setup({ limit: 15 });
      expect(shownSize()).toBe('15');
      chooseSize(10);
      expect(host.limitChanges).toEqual([10]);
    });

    const invalid: [string, object][] = [
      ['limit undefined', { limit: undefined }],
      ['limit null', { limit: null }],
      ['limit 0', { limit: 0 }],
      ['currentPage undefined', { currentPage: undefined }],
      ['currentPage negative', { currentPage: -3 }],
    ];
    for (const [name, values] of invalid) {
      it(`falls back to page 1 and 10 rows: ${name}`, () => {
        setup(values);
        expect(text()).toContain('1–10 of 240');
      });
    }

    it('shows no results while total is undefined', () => {
      setup({ total: undefined });
      expect(text()).toContain('No results');
    });

    it('shows large totals with separators', () => {
      setup({ total: 1234567 });
      expect(text()).toContain('1,234,567');
    });
  });

  describe('events', () => {
    it('emits skip and take for a page and for a new size', () => {
      setup();
      click('Next page');
      chooseSize(25);
      expect(host.pageChanges).toEqual([
        { skip: 10, take: 10 },
        { skip: 0, take: 25 },
      ]);
      expect(host.limitChanges).toEqual([25]);
    });

    it('informs the parent when its page no longer exists and the shown page is clicked', () => {
      setup({ currentPage: 24 });
      update({ total: 35 });
      expect(activePage()).toBe('4');
      click('Page 4');
      expect(host.pageChanges).toEqual([{ skip: 30, take: 10 }]);
    });

    it('has updated the two-way bindings when changePage fires', () => {
      const twoWay = TestBed.createComponent(TwoWayHostComponent);
      fixture = twoWay;
      fixture.detectChanges();
      click('Page 3');
      chooseSize(20);
      expect(twoWay.componentInstance.records).toEqual([
        { page: 3, limit: 10, skip: 20 },
        { page: 1, limit: 20, skip: 0 },
      ]);
    });
  });

  describe('page numbers', () => {
    it('never hides a single page behind the dots', () => {
      setup({ total: 100, currentPage: 4 });
      expect(pageList().join(' ')).toBe('1 2 3 4 5 … 10');
      update({ currentPage: 5 });
      expect(pageList().join(' ')).toBe('1 … 4 5 6 … 10');
      update({ currentPage: 7 });
      expect(pageList().join(' ')).toBe('1 … 6 7 8 9 10');
    });

    for (const siblings of [0, 1, 2]) {
      it(`are complete and in order for up to 14 pages with ${siblings} siblings`, () => {
        setup({ siblings });
        for (let last = 2; last <= 14; last++) {
          for (let page = 1; page <= last; page++) {
            update({ total: last * 10, currentPage: page });
            const items = pageList();
            const context = `page ${page} of ${last}: ${items.join(' ')}`;
            const numbers = items.filter((item) => item !== '…').map(Number);
            expect(numbers[0]).withContext(context).toBe(1);
            expect(numbers.at(-1)).withContext(context).toBe(last);
            expect(numbers).withContext(context).toContain(page);
            expect(items.length)
              .withContext(context)
              .toBe(Math.min(last, siblings * 2 + 5));
            items.forEach((item, index) => {
              if (index === 0) return;
              if (item === '…')
                expect(Number(items[index + 1]) - Number(items[index - 1]))
                  .withContext(context)
                  .toBeGreaterThan(2);
              else if (items[index - 1] !== '…')
                expect(Number(item) - Number(items[index - 1]))
                  .withContext(context)
                  .toBe(1);
            });
          }
        }
      });
    }
  });
});
