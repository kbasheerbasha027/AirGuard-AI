import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Share2, X, Check, Copy } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { calculateCigarettesAvoided } from '../../utils/formulas';

export const ShareReportCardModal: React.FC = () => {
  const { shareReportCardOpen, setShareReportCardOpen, currentLocation, airData, breathBudget, pledges } = useApp();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const cigAvoided = calculateCigarettesAvoided(airData.pm25, 80, 24);
  const activePledgesCount = pledges.filter((p) => p.userPledged).length;

  useEffect(() => {
    if (!shareReportCardOpen) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Canvas size (1200 x 630 - standard OG / Social share card)
    canvas.width = 1200;
    canvas.height = 630;

    // 1. Dark Forest Gradient Background
    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 630);
    bgGrad.addColorStop(0, '#0C1B18');
    bgGrad.addColorStop(0.5, '#102C27');
    bgGrad.addColorStop(1, '#071512');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 630);

    // Decorative ambient circles
    ctx.fillStyle = 'rgba(22, 163, 106, 0.15)';
    ctx.beginPath();
    ctx.arc(200, 150, 180, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(52, 211, 153, 0.08)';
    ctx.beginPath();
    ctx.arc(1050, 480, 220, 0, Math.PI * 2);
    ctx.fill();

    // Border stroke
    ctx.strokeStyle = 'rgba(221, 244, 231, 0.15)';
    ctx.lineWidth = 3;
    ctx.strokeRect(25, 25, 1150, 580);

    // 2. Brand Header
    ctx.fillStyle = '#34D399';
    ctx.font = 'bold 36px Inter, sans-serif';
    ctx.fillText('AIRGUARD AI', 70, 95);

    ctx.fillStyle = '#DDF4E7';
    ctx.font = '500 20px Inter, sans-serif';
    ctx.fillText('Breathe Smart. Stay Protected.', 70, 130);

    // Date & Location badge on right
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.roundRect(830, 60, 300, 75, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 22px Inter, sans-serif';
    ctx.fillText(`${currentLocation.name}`, 855, 95);
    ctx.fillStyle = '#9CA3AF';
    ctx.font = '16px Inter, sans-serif';
    ctx.fillText(`Live AQI: ${airData.aqi} • ${new Date().toLocaleDateString('en-GB')}`, 855, 122);

    // 3. Central Metric 1: Breath Budget Ring representation
    ctx.fillStyle = 'rgba(18, 38, 34, 0.8)';
    ctx.roundRect(70, 180, 480, 360, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(22, 163, 106, 0.4)';
    ctx.stroke();

    ctx.fillStyle = '#A7F3D0';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillText('DAILY BREATH BUDGET', 110, 230);

    // Big score
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 110px Inter, sans-serif';
    ctx.fillText(`${breathBudget.score}`, 110, 350);

    ctx.fillStyle = '#6EE7B7';
    ctx.font = 'bold 26px Inter, sans-serif';
    ctx.fillText('/ 100', 300, 330);

    ctx.fillStyle = '#D1D5DB';
    ctx.font = '18px Inter, sans-serif';
    ctx.fillText(`Status: ${breathBudget.status} Air Resilience`, 110, 400);
    ctx.fillText(`Streak: ${breathBudget.streak} Days of Protective Action`, 110, 435);

    // 4. Metric 2: Impact metrics
    ctx.fillStyle = 'rgba(18, 38, 34, 0.8)';
    ctx.roundRect(580, 180, 550, 165, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.3)';
    ctx.stroke();

    ctx.fillStyle = '#FCD34D';
    ctx.font = 'bold 18px Inter, sans-serif';
    ctx.fillText('SMOKE AVOIDED EQUIVALENCE', 615, 225);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 48px Inter, sans-serif';
    ctx.fillText(`~${cigAvoided} Cigarettes Inhalation Avoided`, 615, 285);

    ctx.fillStyle = '#9CA3AF';
    ctx.font = '15px Inter, sans-serif';
    ctx.fillText('Calculated via Berkeley Earth Environmental Epidemiology Rule (22 µg/m³ PM2.5/24h)', 615, 320);

    // 5. Metric 3: Active Pledges & CO2
    ctx.fillStyle = 'rgba(18, 38, 34, 0.8)';
    ctx.roundRect(580, 375, 550, 165, 20);
    ctx.fill();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.3)';
    ctx.stroke();

    ctx.fillStyle = '#6EE7B7';
    ctx.font = 'bold 18px Inter, sans-serif';
    ctx.fillText('NEIGHBORHOOD COLLECTIVE IMPACT', 615, 420);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px Inter, sans-serif';
    ctx.fillText(`${activePledgesCount} Community Pledges Active`, 615, 470);

    ctx.fillStyle = '#9CA3AF';
    ctx.font = '15px Inter, sans-serif';
    ctx.fillText('Lowering localized neighborhood particulate density with sustainable daily swaps.', 615, 510);

    // 6. Footer
    ctx.fillStyle = '#6EE7B7';
    ctx.font = '500 16px Inter, sans-serif';
    ctx.fillText('airguard.ai • #AirGuardAI #BreatheSmart #CleanAirMatters', 70, 580);

    setImageUrl(canvas.toDataURL('image/png'));
  }, [shareReportCardOpen, currentLocation, airData, breathBudget, pledges]);

  const handleDownload = () => {
    if (!imageUrl) return;
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = `AirGuard-Report-Card-${currentLocation.name}.png`;
    a.click();
  };

  const handleCopyShare = () => {
    const text = `I just checked my daily clean air status on AirGuard AI!
📍 City: ${currentLocation.name} (Live AQI: ${airData.aqi})
🛡️ Breath Budget: ${breathBudget.score}/100 (${breathBudget.status})
🚭 Avoided ~${cigAvoided} cigarette equivalent of particulate smoke today!
Breathe Smart. Stay Protected with AirGuard AI.`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  if (!shareReportCardOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative w-full max-w-3xl rounded-2xl bg-white dark:bg-surface-dark-card border border-surface-light-border dark:border-surface-dark-border p-6 shadow-2xl"
      >
        <div className="flex items-center justify-between pb-4 border-b border-surface-light-border dark:border-surface-dark-border">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-forest-100 dark:bg-forest-800 text-forest-700 dark:text-mint-100">
              <Share2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-forest-900 dark:text-white">My Air Quality Report Card</h2>
              <p className="text-xs text-forest-800/70 dark:text-gray-400">Share your clean air commitment on LinkedIn or WhatsApp</p>
            </div>
          </div>
          <button
            onClick={() => setShareReportCardOpen(false)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-forest-800/60"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Hidden Canvas & Visible Preview */}
        <canvas ref={canvasRef} className="hidden" />

        <div className="mt-4 rounded-xl overflow-hidden border border-surface-light-border dark:border-surface-dark-border shadow-inner">
          {imageUrl && (
            <img src={imageUrl} alt="Air Report Card" className="w-full h-auto object-contain" />
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleCopyShare}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-surface-light-border dark:border-surface-dark-border text-forest-900 dark:text-white hover:bg-forest-50 dark:hover:bg-forest-800/40 text-sm font-medium transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied to Clipboard!' : 'Copy Share Text'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 text-sm font-semibold transition-colors shadow-sm"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG Card</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

