import React from "react";
import { Button } from "@/components/ui";
import { Plan, PlanType } from "@/lib/constants/plans";
import { PlanFeatureList } from "./PlanFeatureList";
import { CurrentPlanBadge } from "./CurrentPlanBadge";

interface PlanCardProps {
  plan: Plan;
  isCurrentPlan: boolean;
  isMostPopular?: boolean;
  onSelectPlan?: (planId: PlanType) => void;
  isLoading?: boolean;
}

export function PlanCard({ plan, isCurrentPlan, isMostPopular, onSelectPlan, isLoading }: PlanCardProps) {
  const isPremium = plan.id === "AUTHOR";

  return (
    <div
      className={`
        relative flex h-full flex-col rounded-3xl p-6 sm:p-8 transition-[border-color,box-shadow] duration-300
        ${isCurrentPlan
          ? 'surface-selected'
          : isPremium
            ? 'surface border-accent-buy/40 hover:border-accent-buy/70 hover:shadow-glow'
            : 'surface hover:border-border-hover'
        }
      `}
      role="article"
      aria-label={`${plan.name} plan`}
    >
      {isMostPopular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <div className="bg-lavender inline-flex items-center whitespace-nowrap rounded-full px-4 py-1 shadow-[0_8px_20px_-8px_rgb(214_182_245/0.6)]">
            <span className="text-text-on-light text-xs font-semibold">
              Most popular
            </span>
          </div>
        </div>
      )}

      {isCurrentPlan && (
        <div className={`absolute ${isMostPopular ? 'top-4 right-4' : '-top-3 left-6'}`}>
          <CurrentPlanBadge />
        </div>
      )}

      <div className={`flex flex-1 flex-col ${isMostPopular ? 'pt-4' : 'pt-2'}`}>
        <h3 className="font-display text-3xl text-text-primary mb-2">
          {plan.name}
        </h3>

        <div className="mb-6 border-b border-border pb-6">
          <p className={`font-display text-5xl tracking-tight ${isPremium ? 'text-accent-buy' : 'text-text-primary'}`}>
            {plan.price}
          </p>
        </div>

        <div className="mb-8 flex-1">
          <PlanFeatureList features={plan.features} />
        </div>

        <div>
          <Button
            variant={isCurrentPlan ? "secondary" : isPremium ? "primary" : "outline"}
            size="lg"
            className="w-full"
            disabled={isCurrentPlan || isLoading}
            onClick={() => onSelectPlan?.(plan.id)}
            aria-label={isCurrentPlan ? "Current plan selected" : `Purchase ${plan.name} plan`}
          >
            {isLoading ? "Processing..." : isCurrentPlan ? "Current plan" : "Purchase"}
          </Button>
        </div>
      </div>
    </div>
  );
}
