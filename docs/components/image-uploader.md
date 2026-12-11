# ImageUploader

图片上传，桥接 antd-mobile `ImageUploader`，替代桌面端的 `Upload`，聚焦图片选择 / 拍照场景。

<demo react="../demos/image-uploader.tsx" title="图片上传" description="upload 通过 componentProps 注入，值为 ImageUploadItem 数组" />

## API

继承 antd-mobile `ImageUploaderProps`，通过 `componentProps` 传入：

| 属性 | 说明 | 类型 |
| --- | --- | --- |
| `value` / `onChange` | 与字段协议一致，值为 `ImageUploadItem[]`，由桥接层自动注入 | - |
| `upload` | 上传函数，接收 `File`，返回 `ImageUploadItem` | `(file: File) => Promise<ImageUploadItem>` |
| `maxCount` | 最大数量 | `number` |
| `accept` | 文件类型 | `string` |
| `multiple` | 是否多选 | `boolean` |
| `deletable` / `showUpload` | 是否可删除 / 是否展示添加按钮 | `boolean` |

## 值的形态

字段值是 `ImageUploadItem[]`（每项至少含 `url`）。上传逻辑不内置，通过 `componentProps.upload` 注入，真实项目通常在其中把文件传到 OSS / 服务端再返回 `url`。

## 阅读态

`readPretty` 下渲染为 `TextImageUploader`，以缩略图列表展示。
