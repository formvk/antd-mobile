import { useEffect, useRef } from 'react'
import type { MutableRefObject, RefObject } from 'react'

type EventType = MouseEvent | TouchEvent

type BasicTarget<T = HTMLElement> =
  | (() => T | null)
  | T
  | null
  | MutableRefObject<T | null | undefined>
  | RefObject<T | null | undefined>

type TargetElement = HTMLElement | Element | Document | Window

const getTargetElement = (target?: BasicTarget<TargetElement>, defaultElement?: TargetElement) => {
  if (!target) return defaultElement
  if (typeof target === 'function') return target()
  if ('current' in target) return target.current
  return target
}

/** 监听目标元素外部的点击 / 触摸，供 Editable 点击外部时退出编辑态 */
export const useClickAway = (
  onClickAway: (event: EventType) => void,
  target: BasicTarget | BasicTarget[],
  eventName: string = 'click'
) => {
  const onClickAwayRef = useRef(onClickAway)

  useEffect(() => {
    onClickAwayRef.current = onClickAway
  })

  useEffect(() => {
    const handler = (event: EventType) => {
      const targets = Array.isArray(target) ? target : [target]
      const inside = targets.some(item => {
        const node = getTargetElement(item) as HTMLElement
        return !node || node?.contains(event.target as Node)
      })
      if (inside) return
      onClickAwayRef.current(event)
    }

    document.addEventListener(eventName, handler as EventListener)
    return () => document.removeEventListener(eventName, handler as EventListener)
  }, [target, eventName])
}
