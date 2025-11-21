/**
 * Auction Component
 * Live auction interface with bid history
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gavel, TrendingUp, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { UrgencyTimer } from '@/components/psychology/UrgencyTimer';
import { cn } from '@/lib/utils';
import type { AuctionDetails, Bid } from '@/services/marketModes';
import { validateBid } from '@/services/marketModes';

export interface AuctionInterfaceProps {
  auction: AuctionDetails;
  currentUserId?: number;
  onPlaceBid: (amount: number) => Promise<void>;
  className?: string;
}

export function AuctionInterface({
  auction,
  currentUserId,
  onPlaceBid,
  className,
}: AuctionInterfaceProps) {
  const [bidAmount, setBidAmount] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const suggestedBid = (auction.currentBid ?? auction.currentPrice) + auction.minBidIncrement;
  const userBids = auction.bids.filter((b) => String(b.userId) === String(currentUserId));
  const isWinning = userBids.some((b) => b.status === 'winning');

  useEffect(() => {
    setBidAmount(suggestedBid.toString());
  }, [suggestedBid]);

  const handlePlaceBid = async () => {
    const amount = parseFloat(bidAmount);
    
    if (isNaN(amount)) {
      setError('Please enter a valid amount');
      return;
    }

    const validation = validateBid(
      amount,
      auction.currentBid ?? auction.currentPrice
    );

    if (!validation.valid) {
      setError(validation.message || 'Invalid bid');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      await onPlaceBid(amount);
      setBidAmount((amount + auction.minBidIncrement).toString());
    } catch (err) {
      setError('Failed to place bid. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const quickBidAmounts = [
    suggestedBid,
    suggestedBid + auction.minBidIncrement,
    suggestedBid + auction.minBidIncrement * 2,
  ];

  return (
    <div className={cn('space-y-6', className)}>
      {/* Auction Status */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gavel className="h-5 w-5 text-primary" />
            <h3 className="text-lg font-bold">Live Auction</h3>
          </div>
          {auction.reserveMet ? (
            <Badge className="bg-green-500 text-white">Reserve Met</Badge>
          ) : (
            <Badge variant="outline">Reserve Not Met</Badge>
          )}
        </div>

        {/* Current Bid */}
        <div className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border-2 border-primary/20">
          <div className="text-sm text-muted-foreground mb-1">Current Bid</div>
          <motion.div
            key={auction.currentBid}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            className="text-4xl font-bold text-primary"
          >
            ₹{(auction.currentBid ?? auction.currentPrice).toLocaleString()}
          </motion.div>
          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              {auction.bidCount} bids
            </span>
            {isWinning && (
              <Badge className="bg-green-500 text-white">You're Winning!</Badge>
            )}
          </div>
        </div>

        {/* Countdown */}
        <UrgencyTimer
          endTime={auction.endTime}
          label="Auction ends in"
          variant="critical"
        />
      </div>

      {/* Place Bid */}
      <div className="space-y-3">
        <div className="flex gap-2">
          <div className="flex-1">
            <Input
              type="number"
              value={bidAmount}
              onChange={(e) => {
                setBidAmount(e.target.value);
                setError('');
              }}
              placeholder={`Minimum: ₹${suggestedBid}`}
              className="h-12 text-lg"
              disabled={isSubmitting}
            />
          </div>
          <Button
            size="lg"
            onClick={handlePlaceBid}
            disabled={isSubmitting}
            className="px-8"
          >
            {isSubmitting ? 'Placing...' : 'Place Bid'}
          </Button>
        </div>

        {/* Quick Bid Buttons */}
        <div className="flex gap-2">
          {quickBidAmounts.map((amount) => (
            <Button
              key={amount}
              variant="outline"
              size="sm"
              onClick={() => setBidAmount(amount.toString())}
              disabled={isSubmitting}
              className="flex-1"
            >
              ₹{amount.toLocaleString()}
            </Button>
          ))}
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-destructive"
          >
            {error}
          </motion.div>
        )}
      </div>

      {/* Bid History */}
      <BidHistory bids={auction.bids} currentUserId={currentUserId} />
    </div>
  );
}

interface BidHistoryProps {
  bids: Bid[];
  currentUserId?: number;
}

function BidHistory({ bids, currentUserId }: BidHistoryProps) {
  const recentBids = [...bids]
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 10);

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold flex items-center gap-2">
        <TrendingUp className="h-4 w-4" />
        Bid History
      </h4>

      <div className="space-y-2 max-h-60 overflow-y-auto">
        <AnimatePresence initial={false}>
          {recentBids.map((bid) => (
            <motion.div
              key={bid.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={cn(
                'flex items-center justify-between p-3 rounded-lg border',
                String(bid.userId) === String(currentUserId)
                  ? 'bg-primary/5 border-primary/20'
                  : 'bg-accent/30 border-border'
              )}
            >
              <div className="flex items-center gap-3">
                <div>
                  <div className="font-medium text-sm">
                    {bid.userName}
                    {String(bid.userId) === String(currentUserId) && (
                      <span className="text-xs text-primary ml-2">(You)</span>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {new Date(bid.timestamp).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="font-bold text-lg">
                  ₹{bid.amount.toLocaleString()}
                </div>
                {bid.status === 'winning' && (
                  <Badge className="bg-green-500 text-white text-xs">
                    Winning
                  </Badge>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
