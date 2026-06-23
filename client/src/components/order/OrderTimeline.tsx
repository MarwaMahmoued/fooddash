'use client';

import { useTranslations } from 'next-intl';
import { Check, Clock, ChefHat, Truck, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { OrderStatus } from '@/types';

const STATUS_STEPS: { status: OrderStatus; icon: React.ElementType; labelKey: string }[] = [
  { status: 'Pending', icon: Clock, labelKey: 'orderPlaced' },
  { status: 'Preparing', icon: ChefHat, labelKey: 'preparing' },
  { status: 'On The Way', icon: Truck, labelKey: 'onTheWay' },
  { status: 'Delivered', icon: Package, labelKey: 'delivered' },
];

interface OrderTimelineProps {
  currentStatus: OrderStatus;
}

export function OrderTimeline({ currentStatus }: OrderTimelineProps) {
  const t = useTranslations('tracking');
  const currentIndex = STATUS_STEPS.findIndex((s) => s.status === currentStatus);

  return (
    <div className="relative">
      {STATUS_STEPS.map((step, index) => {
        const Icon = step.icon;
        const isCompleted = index <= currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <div key={step.status} className="flex gap-4 pb-8 last:pb-0">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border-2 transition-all duration-300',
                  isCompleted
                    ? 'border-primary bg-primary text-white'
                    : 'border-gray-200 bg-white text-gray-400',
                  isCurrent && 'ring-4 ring-primary/20 scale-110'
                )}
              >
                {isCompleted && index < currentIndex ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <Icon className="h-5 w-5" />
                )}
              </div>
              {index < STATUS_STEPS.length - 1 && (
                <div
                  className={cn(
                    'w-0.5 flex-1 min-h-[2rem] mt-2 transition-colors duration-300',
                    index < currentIndex ? 'bg-primary' : 'bg-gray-200'
                  )}
                />
              )}
            </div>
            <div className="pt-2">
              <p
                className={cn(
                  'font-medium transition-colors',
                  isCompleted ? 'text-gray-900' : 'text-gray-400'
                )}
              >
                {t(step.labelKey as 'orderPlaced')}
              </p>
              {isCurrent && (
                <p className="text-sm text-primary mt-1 animate-pulse">
                  {t('estimatedDelivery')}: 30-45 min
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
