import type { Form, VoidField } from '@formvk/core'
import { connect, RecursionField, useField, useFieldSchema } from '@formvk/react'
import { action, observable, shallow } from '@formvk/reactive'
import { observer } from '@formvk/reactive-react'
import type { Schema, SchemaKey } from '@formvk/schema'
import { Steps } from 'antd-mobile'
import cls from 'classnames'
import { useEffect, useMemo } from 'react'

import { isComponentOf, usePrefixCls } from '../../shared'
import type { FormValue, PassthroughProps } from '../../shared'

export interface IFormStep {
  connect: (steps: SchemaStep[], field: VoidField) => void
  current: number
  allowNext: boolean
  allowBack: boolean
  setCurrent(key: number): void
  submit: Form['submit']
  next(): void
  back(): void
}

export interface IFormStepProps {
  formStep?: IFormStep
  current?: number
  direction?: 'horizontal' | 'vertical'
  className?: string
  style?: React.CSSProperties
  children?: React.ReactNode
  [key: string]: unknown
}

type SchemaStep = {
  name: SchemaKey
  props: PassthroughProps
  schema: Schema
}

const parseSteps = (schema: Schema) => {
  const steps: SchemaStep[] = []
  schema.mapProperties((stepSchema, name) => {
    if (isComponentOf(stepSchema.component, 'StepPane')) {
      steps.push({
        name,
        props: stepSchema.get('componentProps') || {},
        schema: stepSchema,
      })
    }
  })
  return steps
}

export const createFormStep = (defaultCurrent = 0): IFormStep => {
  // shallow：顶层 env 可响应，steps 元素及 Form/VoidField/Schema 等类实例保持原始引用
  const env = shallow({
    form: null as Form | null,
    field: null as VoidField | null,
    steps: [] as SchemaStep[],
  })

  const setDisplay = action.bound((target: number) => {
    const currentStep = env.steps[target]
    if (!currentStep) return
    env.steps.forEach(({ name }) => {
      env.form?.query(`${env.field?.address}.${name}`).take(field => {
        if (name === currentStep.name) {
          field.setDisplay('visible')
        } else {
          field.setDisplay('hidden')
        }
      })
    })
  })

  const next = action.bound(() => {
    if (formStep.allowNext) {
      formStep.setCurrent(formStep.current + 1)
    }
  })

  const back = action.bound(() => {
    if (formStep.allowBack) {
      formStep.setCurrent(formStep.current - 1)
    }
  })

  // formvk reactive 无 model/markRaw：observable 承载 current 与方法，getter 自动获得响应式
  const formStep: IFormStep = observable({
    connect(steps, field) {
      env.steps = steps
      env.form = field?.form ?? null
      env.field = field ?? null
    },
    current: defaultCurrent,
    setCurrent(key: number) {
      // 已连接步骤时忽略越界索引，避免把 current 写成不存在的步骤
      if (env.steps.length && !env.steps[key]) return
      setDisplay(key)
      formStep.current = key
    },
    get allowNext() {
      return formStep.current < env.steps.length - 1
    },
    get allowBack() {
      return formStep.current > 0
    },
    async next() {
      try {
        await env.form?.validate()
        if (env.form?.valid) {
          next()
        }
      } catch {
        // 校验失败时停留当前步
      }
    },
    back() {
      back()
    },
    submit(onSubmit) {
      return env.form?.submit?.(onSubmit) as Promise<FormValue>
    },
  })
  return formStep
}

export const FormStep = connect(
  observer((props: IFormStepProps) => {
    const { formStep, className, ...restProps } = props
    const field = useField<VoidField>()
    const prefixCls = usePrefixCls('step', restProps)
    const schema = useFieldSchema()
    const steps = useMemo(() => (schema ? parseSteps(schema) : []), [schema])
    // connect 会写入响应式 env，必须放在渲染之后执行，否则渲染期触发订阅更新会死循环
    useEffect(() => {
      if (field) formStep?.connect?.(steps, field)
    }, [formStep, steps, field])
    if (!field || !schema) return null
    const current = props.current ?? formStep?.current ?? 0

    return (
      <div className={cls(prefixCls, className)}>
        <Steps {...restProps} current={current} style={{ marginBottom: 10, ...props.style }}>
          {steps.map(({ name, props: stepProps, schema: stepSchema }) => (
            <Steps.Step
              key={String(name)}
              title={stepSchema.get('title')}
              description={stepSchema.get('description')}
              {...stepProps}
            />
          ))}
        </Steps>
        {steps.map(({ name, schema: stepSchema }, index) => {
          if (index !== current) return null
          return <RecursionField key={String(name)} name={name} schema={stepSchema} />
        })}
      </div>
    )
  })
)
