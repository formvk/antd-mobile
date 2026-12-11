# 表单校验

校验统一收敛在 Schema 的 `required` 与 `validator` 上，由内核执行；组件只负责通过 `FormItem` 展示错误信息，不在控件内私自手写校验或清错逻辑。

## 必填校验

```tsx
const schema = createSchema({
  username: f.Input({ title: '用户名', required: true }),
  phone: f.Input({
    title: '手机号',
    required: true,
    validator: 'phone',
  }),
})
```

## 内置格式校验器

内核内置常用格式：`phone`、`email`、`url`、`number`、`integer` 等，直接传字符串即可。

```tsx
const schema = createSchema({
  email: f.Input({ title: '邮箱', validator: 'email' }),
  homepage: f.Input({ title: '主页', validator: 'url' }),
})
```

## 自定义校验器

返回字符串表示错误信息，返回 `false` / 抛错表示校验失败；返回空值表示通过。

```tsx
const schema = createSchema({
  password: f.Password({ title: '密码', required: true }),
  confirm: f.Password({
    title: '确认密码',
    validator: (value, _rule, { form }) =>
      value === form.values.password ? true : '两次输入的密码不一致',
  }),
})
```

## 异步校验

返回 Promise 即可，校验中时字段 `validateStatus` 为 `validating`，可据此展示加载态。

```tsx
const schema = createSchema({
  nickname: f.Input({
    title: '昵称',
    validator: async value => {
      const occupied = await checkNicknameRemote(value)
      return occupied ? '该昵称已被占用' : true
    },
  }),
})
```

## 提交时滚动到首个错误

在 `Form` 上开启 `scrollToFirstError`，提交校验失败会自动滚动定位到第一个错误字段（依赖 `data-formvk-help` 稳定标记）：

```tsx
<Form form={form} scrollToFirstError>
  <SchemaField schema={schema} />
</Form>
```
