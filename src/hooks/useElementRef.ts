import { useRef } from 'react'

/** Shorthand for useRef<HTMLElement>(null as unknown as HTMLElement) */
export default function useElementRef<T extends HTMLElement>() {
  return useRef<T>(null as unknown as T)
}
