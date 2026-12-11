# FormStep

分步表单，基于 antd-mobile `Steps`。子步骤用 `StepPane` 声明，配合 `createFormStep` 控制当前步；调用 `next()` 会先校验当前步骤，通过后才前进。

<demo react="../demos/form-step.tsx" title="分步表单" description="下一步前校验当前步，上一步/下一步按边界禁用" />

## 何时使用

- 表单可明确拆分为多个阶段，需要引导用户逐段填写时。

## FormStep API

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `formStep` | `createFormStep` 创建的受控实例 | `IFormStep` |
| `current` | 当前步（非受控场景） | `number` |
| `direction` | 步骤条方向 | `'horizontal' \| 'vertical'` |

## StepPane

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `title` | 步骤标题 | `ReactNode` |

## createFormStep

```ts
const formStep = createFormStep(0)
```

| 成员 | 说明 |
| --- | --- |
| `current` | 当前步索引 |
| `allowNext` / `allowBack` | 是否允许前进 / 后退（边界自动计算） |
| `next()` | 校验当前步，通过后前进 |
| `back()` | 返回上一步 |
| `setCurrent(index)` | 直接跳转 |
| `submit` | 绑定的表单提交方法 |
