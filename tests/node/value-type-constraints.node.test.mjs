import test from 'node:test'
import assert from 'node:assert/strict'
import { checkInstances } from '../../src/core/testing.ts'
import { emptyOntology } from '../../src/core/types.ts'

function make() {
  const o = emptyOntology('t')
  o.valueTypes = [{
    kind: 'valueType', id: 'vt-code', apiName: 'imoCode', displayName: 'IMO', description: '',
    baseType: 'string', pattern: '^[A-Z]{3}[0-9]{3}$', enumValues: undefined,
  }, {
    kind: 'valueType', id: 'vt-kg', apiName: 'kg', displayName: 'Kg', description: '',
    baseType: 'double', min: 0, max: 100,
  }]
  o.objectTypes = [{
    kind: 'objectType', id: 'ot', apiName: 'item', displayName: 'Item', description: '',
    properties: [
      { apiName: 'code', displayName: 'code', description: '', baseType: 'string', required: true, array: false, valueTypeId: 'vt-code' },
      { apiName: 'kg', displayName: 'kg', description: '', baseType: 'double', required: true, array: false, valueTypeId: 'vt-kg' },
    ],
    primaryKey: 'code', titleProperty: 'code',
  }]
  return o
}

test('值类型的正则、上下限在实例检查时生效', () => {
  const o = make()
  o.sampleInstances = [{ id: 'bad', objectTypeId: 'ot', values: { code: 'xx', kg: 150 } }]
  const p = checkInstances(o)[0].problems
  assert.ok(p.some((x) => x.includes('code') && x.includes('值类型')))
  assert.ok(p.some((x) => x.includes('kg') && x.includes('上限')))
})
test('符合值类型约束的实例不报错', () => {
  const o = make()
  o.sampleInstances = [{ id: 'ok', objectTypeId: 'ot', values: { code: 'ABC123', kg: 50 } }]
  assert.deepEqual(checkInstances(o)[0].problems, [])
})
