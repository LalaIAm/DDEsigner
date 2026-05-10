"use client";

import React from "react";

type ComponentErrorBoundaryProps = {
  children: React.ReactNode;
  fallbackTitle?: string;
};

type ComponentErrorBoundaryState = {
  hasError: boolean;
};

export class ComponentErrorBoundary extends React.Component<
  ComponentErrorBoundaryProps,
  ComponentErrorBoundaryState
> {
  override state: ComponentErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ComponentErrorBoundaryState {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-[16px] border border-[#A64D5E]/50 bg-[#A64D5E]/12 p-4 text-[#F3F0EA]">
          <p className="font-[var(--font-heading)] text-xl tracking-[-0.02em]">
            {this.props.fallbackTitle ?? "Something went wrong"}
          </p>
          <p className="mt-2 font-[var(--font-body)] text-sm leading-6 text-[#E2A8B4]">
            This panel could not render. Try refreshing or reopening the workspace.
          </p>
        </div>
      );
    }

    return this.props.children;
  }
}
