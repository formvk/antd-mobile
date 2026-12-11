import { EllipsisText } from '@formvk/antd-mobile'

const longText =
  '这是一段非常长的文本，用于演示 EllipsisText 在空间不足时的省略与展开能力，默认单行尾部省略，也可以配置多行省略。'

const Demo = () => (
  <div style={{ display: 'grid', gap: 12 }}>
    <EllipsisText>{longText}</EllipsisText>
    <EllipsisText rows={2} expandText="展开" collapseText="收起">
      {longText}
    </EllipsisText>
  </div>
)

export default Demo
