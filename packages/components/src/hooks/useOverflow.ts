import { useEffect, useRef, useState } from 'react'

/**
 * 通过比较容器 scrollWidth / clientWidth 判断单行内容是否被省略号裁剪，
 * 供 EllipsisText 在溢出时决定是否展示完整内容。
 */
export function useOverflow<Container extends HTMLElement, Content extends HTMLElement>() {
  const [overflow, setOverflow] = useState(false)
  const containerRef = useRef<Container>(null)
  const contentRef = useRef<Content>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const measure = () => {
      const node = containerRef.current
      if (!node || !node.clientWidth) return
      setOverflow(node.scrollWidth > node.clientWidth)
    }

    const observer = new ResizeObserver(measure)
    observer.observe(container)
    if (contentRef.current) observer.observe(contentRef.current)
    measure()

    return () => observer.disconnect()
  }, [])

  return {
    overflow,
    containerRef,
    contentRef,
  }
}
