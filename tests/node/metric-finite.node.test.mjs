import test from 'node:test'
import assert from 'node:assert/strict'
import { runMetric } from '../../src/core/testing.ts'
import { emptyOntology } from '../../src/core/types.ts'

function setup(valuesList) {
  const o = emptyOntology('t')
  o.objectTypes = [{
    kind: 'objectType', id: 'ot', apiName: 'item', displayName: 'Item', description: '',
    properties: [
      { apiName: 'id', displayName: 'id', description: '', baseType: 'string', required: true, array: false },
      { apiName: 'n', displayName: 'n', description: '', baseType: 'double', required: false, array: false },
    ],
    primaryKey: 'id', titleProperty: 'id',
  }]
  o.sampleInstances = valuesList.map((values, i) => ({ id: 'i' + i, objectTypeId: 'ot', values }))
  const metric = {
    kind: 'metric', id: 'm', apiName: 'sumN', displayName: 'Sum', description: '',
    objectTypeId: 'ot', aggregation: 'sum', propertyApiName: 'n',
  }
  return { o, metric }
}

test('sum/avg 忽略 NaN 和 Infinity，不被带偏', () => {
  const { o, metric } = setup([
    { id: 'a', n: 10 },
    { id: 'b', n: NaN },
    { id: 'c', n: Infinity },
    { id: 'd', n: 5 },
  ])
  const sum = runMetric(o, metric)
  assert.equal(sum.value, 15)
  const avg = runMetric(o, { ...metric, aggregation: 'avg' })
  assert.equal(avg.value, 7.5)
})
test('全是非有限值时结果为空，而不是 NaN', () => {
  const { o, metric } = setup([{ id: 'a', n: NaN }, { id: 'b', n: Infinity }])
  assert.equal(runMetric(o, metric).value, null)
})
