import { Component, type ReactNode } from 'react'

type SceneBoundaryProps = {
  children: ReactNode
  fallback: ReactNode
}

type SceneBoundaryState = {
  failed: boolean
}

export class SceneBoundary extends Component<SceneBoundaryProps, SceneBoundaryState> {
  state: SceneBoundaryState = { failed: false }

  static getDerivedStateFromError(): SceneBoundaryState {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('3D scene unavailable — showing the illustrated cup instead.', error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
