import { Component, type ErrorInfo, type ReactNode } from "react";

/** Tree the boundary guards. */
interface Props {
  children: ReactNode;
}

/** Error caught from the tree, null while it renders normally. */
interface State {
  error: Error | null;
}

/** Root boundary: render a recovery screen for an error thrown anywhere in the tree, which would otherwise leave a blank page. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    if (typeof console !== "undefined") {
      console.error("[loquela] unhandled error", error, info.componentStack);
    }
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  private handleReset = (): void => {
    this.setState({ error: null });
  };

  render(): ReactNode {
    if (!this.state.error) return this.props.children;
    const message = this.state.error.message || String(this.state.error);
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background p-6 text-foreground">
        <div className="max-w-md space-y-4 text-center">
          <div className="text-3xl font-bold">Qualcosa è andato storto</div>
          <p className="text-sm text-muted-foreground">
            L'app ha incontrato un errore imprevisto. Le tue impostazioni sono salvate nel browser.
            Ricarica la pagina o torna alla pagina iniziale.
          </p>
          <pre className="whitespace-pre-wrap break-all rounded border border-border bg-muted p-3 text-left text-xs text-muted-foreground">
            {message}
          </pre>
          <div className="flex justify-center gap-2">
            <button
              onClick={this.handleReload}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Ricarica
            </button>
            {/* Full load of "/": the boundary sits outside the router, and the failing route is left behind. */}
            <a
              href="/"
              className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Pagina iniziale
            </a>
            <button
              onClick={this.handleReset}
              className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
            >
              Chiudi
            </button>
          </div>
        </div>
      </div>
    );
  }
}
