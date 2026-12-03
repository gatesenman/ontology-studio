import test from 'node:test'
import assert from 'node:assert/strict'
import { checkInstances } from '../../src/core/testing.ts'
import { emptyOntology } from '../../src/core/types.ts'

function two(a, b) {
  const o = emptyOntology('t')
  o.objectTypes = [{
    kind: 'objectType', id: 'ot', apiName: 'item', displayName: 'Item', description: '',
    properties: [
      { apiName: 'code', displayName: 'code', description: '', baseType: 'string', required: true, array: false },
    ],
    primaryKey: 'code', titleProperty: 'code',
  }]
  o.sampleInstances = [
    { id: 'i1', objectTypeId: 'ot', values: { code: a } },
    { id: 'i2', objectTypeId: 'ot', values: { code: b } },
  ]
  return o
}

test('同一对象类型下重复的主键值被标记', () => {
  const r = checkInstances(two('S1', 'S1'))
  assert.ok(r[1].problems.some((p) => p.includes('主键值重复') && p.includes('i1')))
  assert.equal(r[0].problems.some((p) => p.includes('主键值重复')), false)
})
test('不同主键值以及不同类型之间同值不冲突', () => {
  const ok = checkInstances(two('S1', 'S2'))
  assert.ok(ok.every((r) => r.problems.length === 0))
})
