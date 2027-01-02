import { Component, ReactNode } from 'react';

/**
 * Put around a part the page can do without, such as the 3D tour. If that part fails to load or breaks, it is
 * replaced by `instead` and the rest of the page carries on.
 */
export default class KeepGoing extends Component<{ children: ReactNode; instead?: ReactNode }, { broken: boolean }> {
  declare props: Readonly<{ children: ReactNode; instead?: ReactNode }>;
  state = { broken: false };

  static getDerivedStateFromError() {
    return { broken: true };
  }

  componentDidCatch(error: unknown) {
    console.warn('An optional part of the page could not be shown:', error);
  }

  render() {
    return this.state.broken ? (this.props.instead ?? null) : this.props.children;
  }
}
