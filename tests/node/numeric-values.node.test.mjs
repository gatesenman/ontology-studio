import test from 'node:test'
import assert from 'node:assert/strict'
import { checkInstances } from '../../src/core/testing.ts'
import { emptyOntology } from '../../src/core/types.ts'

function ont(values) {
  const o = emptyOntology('t')
  o.objectTypes = [{
    kind: 'objectType', id: 'ot', apiName: 'item', displayName: 'Item', description: '',
    properties: [
      { apiName: 'id', displayName: 'id', description: '', baseType: 'string', required: true, array: false },
      { apiName: 'weight', displayName: 'w', description: '', baseType: 'double', required: true, array: false },
    ],
    primaryKey: 'id', titleProperty: 'id',
  }]
  o.sampleInstances = [{ id: 'i1', objectTypeId: 'ot', values }]
  return o
}

test('NaN 和 Infinity 不能作为合法 double', () => {
  const nan = checkInstances(ont({ id: 'a', weight: NaN }))[0]
  assert.ok(nan.problems.some((p) => p.includes('weight') && p.includes('double')))
  const inf = checkInstances(ont({ id: 'a', weight: Infinity }))[0]
  assert.ok(inf.problems.some((p) => p.includes('weight')))
})
test('有限数字仍通过；整数属性仍拒绝小数', () => {
  const ok = checkInstances(ont({ id: 'a', weight: 1.5 }))[0]
  assert.deepEqual(ok.problems, [])
  const o = ont({ id: 'a', weight: 2 })
  o.objectTypes[0].properties[1].baseType = 'integer'
  o.sampleInstances[0].values.weight = 2.5
  const bad = checkInstances(o)[0]
  assert.ok(bad.problems.some((p) => p.includes('integer')))
})
