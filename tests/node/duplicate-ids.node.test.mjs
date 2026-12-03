import test from 'node:test'
import assert from 'node:assert/strict'
import { validateOntology } from '../../src/core/validate.ts'
import { sampleOntology } from '../../src/core/sample.ts'
import { emptyOntology } from '../../src/core/types.ts'

test('不同种类实体使用相同 id 时报错', () => {
  const o = sampleOntology()
  o.rules[0].id = o.objectTypes[0].id
  const issues = validateOntology(o)
  assert.ok(issues.some((i) => i.message.includes('重复') && i.message.includes('id')))
})
test('样本本体仍无 id 冲突；仅 apiName 重复的原有规则不受影响', () => {
  assert.deepEqual(validateOntology(sampleOntology()), [])
  const o = emptyOntology()
  o.objectTypes = [
    { kind: 'objectType', id: 'a', apiName: 'ship', displayName: 'A', description: '', properties: [], primaryKey: '', titleProperty: '' },
    { kind: 'objectType', id: 'b', apiName: 'ship', displayName: 'B', description: '', properties: [], primaryKey: '', titleProperty: '' },
  ]
  assert.ok(validateOntology(o).some((i) => i.message.includes('API 名称') && i.message.includes('重复')))
})
