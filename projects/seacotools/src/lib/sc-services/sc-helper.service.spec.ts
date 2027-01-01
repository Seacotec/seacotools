import {TestBed} from '@angular/core/testing';
import {DialogService} from '@ngneat/dialog';
import {NgxSpinnerService} from 'ngx-spinner';
import {ToastrService} from 'ngx-toastr';
import {ScHelperService} from './sc-helper.service';

class Money {
  constructor(public amount: number) {}

  format(): string {
    return `${this.amount} EUR`;
  }
}

describe('ScHelperService.getChangedProperties', () => {
  let service: ScHelperService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {provide: DialogService, useValue: {}},
        {provide: ToastrService, useValue: {}},
        {provide: NgxSpinnerService, useValue: {}},
      ],
    });
    service = TestBed.inject(ScHelperService);
  });

  it('returns only the properties that differ', () => {
    expect(service.getChangedProperties({name: 'B', flag: 'CY'}, {name: 'A', flag: 'CY'})).toEqual({name: 'B'});
  });

  it('keeps properties that the original does not have, even when undefined', () => {
    const changes = service.getChangedProperties({name: 'A', note: undefined}, {name: 'A'});
    expect(Object.keys(changes)).toEqual(['note']);
  });

  it('tells null, undefined, 0, false and an empty string apart', () => {
    const updated = {a: null, b: 0, c: '', d: false, e: '1'};
    expect(service.getChangedProperties(updated, {a: undefined, b: null, c: null, d: 0, e: 1})).toEqual(updated);
  });

  it('treats NaN as equal to NaN', () => {
    expect(service.getChangedProperties({a: NaN}, {a: NaN})).toEqual({});
  });

  it('compares dates by their time', () => {
    const changes = service.getChangedProperties(
      {same: new Date(1000), other: new Date(2000)},
      {same: new Date(1000), other: new Date(1000)},
    );
    expect(changes).toEqual({other: new Date(2000)});
  });

  it('compares nested objects and arrays by content', () => {
    const original = {ports: [{id: 1, tags: ['a']}], owner: {name: 'X', city: 'Y'}};
    expect(service.getChangedProperties(
      {ports: [{id: 1, tags: ['a']}], owner: {city: 'Y', name: 'X'}}, original)).toEqual({});
    expect(service.getChangedProperties(
      {ports: [{id: 1, tags: ['b']}], owner: {name: 'X', city: 'Y'}}, original)).toEqual({ports: [{id: 1, tags: ['b']}]});
  });

  it('notices a different order, length or set of keys', () => {
    const updated = {order: [2, 1], shorter: [1], keys: {a: 1}, type: [] as unknown};
    expect(service.getChangedProperties(updated, {order: [1, 2], shorter: [1, 2], keys: {a: 1, b: undefined}, type: {}}))
      .toEqual(updated);
  });

  it('returns a deep copy and leaves the arguments untouched', () => {
    const updated = {owner: {names: ['B']}, flag: 'CY'};
    const changes = service.getChangedProperties(updated, {owner: {names: ['A']}, flag: 'CY'});
    changes.owner!.names.push('C');
    expect(updated).toEqual({owner: {names: ['B']}, flag: 'CY'});
  });

  it('compares class instances by content and keeps their methods', () => {
    const changes = service.getChangedProperties(
      {same: new Money(1), other: new Money(2)}, {same: new Money(1), other: new Money(1)});
    expect(Object.keys(changes)).toEqual(['other']);
    expect(changes.other!.format()).toBe('2 EUR');
  });

  it('compares files and functions by reference and passes them on', () => {
    const file = new File(['a'], 'a.txt');
    const newFile = new File(['a'], 'a.txt');
    const callback = () => 1;
    const changes = service.getChangedProperties({file, newFile, callback: {callback}}, {file, newFile: file, callback: null});
    expect(Object.keys(changes)).toEqual(['newFile', 'callback']);
    expect(changes.newFile).toBe(newFile);
    expect(changes.callback!.callback).toBe(callback);
  });

  it('copes with objects that refer to themselves', () => {
    const node = (name: string) => {
      const result: Record<string, unknown> = {name};
      result['self'] = result;
      return result;
    };
    expect(service.getChangedProperties({node: node('A')}, {node: node('A')})).toEqual({});
    const changes = service.getChangedProperties({node: node('B')}, {node: node('A')});
    expect(changes.node!['self']).toBe(changes.node);
  });

  it('handles a missing original or update', () => {
    const updated = {a: 1};
    expect(service.getChangedProperties(updated, null as never)).toBe(updated);
    expect(service.getChangedProperties(null as never, {a: 1})).toEqual({});
  });
});
