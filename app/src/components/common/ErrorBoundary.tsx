import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode; fallback?: (error: Error, reset: () => void) => ReactNode };
type State = { error: Error | null };

/** Keeps one failing section (for example a 3D viewer) from blanking the whole page. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };
  static getDerivedStateFromError(error: Error): State { return { error }; }
  componentDidCatch(error: Error, info: ErrorInfo): void { console.error('[SimulateX]', error, info.componentStack); }
  reset = (): void => this.setState({ error: null });
  render(): ReactNode {
    const { error } = this.state;
    if (!error) return this.props.children;
    if (this.props.fallback) return this.props.fallback(error, this.reset);
    return (
      <div role="alert" className="m-4 rounded-2xl border border-red-500/30 bg-ink-800 p-4 text-sm text-fg">
        <p className="font-semibold text-red-600 dark:text-red-300">This section could not load.</p>
        <button type="button" onClick={this.reset} className="mt-3 rounded-lg border border-slate-600 px-3 py-2 text-xs">Try again</button>
      </div>
    );
  }
}
