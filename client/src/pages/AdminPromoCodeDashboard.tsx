import React, { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export function AdminPromoCodeDashboard() {
  const [activeTab, setActiveTab] = useState<'generate' | 'manage' | 'analytics'>('generate');
  const [generateCount, setGenerateCount] = useState(6);
  const [campaignName, setCampaignName] = useState('Board Member Preview');
  const [discountValue, setDiscountValue] = useState(1);
  const [accessDays, setAccessDays] = useState(7);

  // Queries
  const { data: codes, refetch: refetchCodes } = trpc.promoCode.getAllCodes.useQuery();
  const { data: campaigns } = trpc.promoCode.getCampaigns.useQuery();

  // Mutations
  const generateMutation = trpc.promoCode.generateCodes.useMutation({
    onSuccess: () => {
      alert('✅ Codes generated successfully!');
      refetchCodes();
      setCampaignName('');
      setGenerateCount(6);
    },
    onError: (error) => {
      alert(`❌ Error: ${error.message}`);
    },
  });

  const updateStatusMutation = trpc.promoCode.updateCodeStatus.useMutation({
    onSuccess: () => {
      alert('✅ Code status updated!');
      refetchCodes();
    },
  });

  const handleGenerateCodes = async () => {
    await generateMutation.mutateAsync({
      count: generateCount,
      campaignName,
      discountValue,
      maxUses: 1,
      accessDurationDays: accessDays,
      applicableTiers: ['elite'],
      description: `Board member exclusive access - ${campaignName}`,
    });
  };

  const handleToggleCode = async (codeId: number, currentStatus: boolean) => {
    await updateStatusMutation.mutateAsync({
      codeId,
      isActive: !currentStatus,
    });
  };

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🎟️ Promo Code Management</h1>
          <p className="text-gray-600">Generate and manage promo codes for board members and campaigns</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 bg-white rounded-lg p-2 shadow-sm">
          <button
            onClick={() => setActiveTab('generate')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'generate'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Generate Codes
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'manage'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Manage Codes
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              activeTab === 'analytics'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Analytics
          </button>
        </div>

        {/* Generate Codes Tab */}
        {activeTab === 'generate' && (
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Generate New Promo Codes</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Number of Codes
                </label>
                <Input
                  type="number"
                  min="1"
                  max="100"
                  value={generateCount}
                  onChange={(e) => setGenerateCount(parseInt(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 6 for board members</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Campaign Name
                </label>
                <Input
                  type="text"
                  value={campaignName}
                  onChange={(e) => setCampaignName(e.target.value)}
                  placeholder="e.g., Board Member Preview"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Discount Value ($)
                </label>
                <Input
                  type="number"
                  step="0.01"
                  value={discountValue}
                  onChange={(e) => setDiscountValue(parseFloat(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Set to $1 for board member preview</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Access Duration (Days)
                </label>
                <Input
                  type="number"
                  min="1"
                  value={accessDays}
                  onChange={(e) => setAccessDays(parseInt(e.target.value))}
                  className="w-full"
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 7 days</p>
              </div>
            </div>

            <Button
              onClick={handleGenerateCodes}
              disabled={generateMutation.isPending}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg"
            >
              {generateMutation.isPending ? '⏳ Generating...' : '✨ Generate Codes'}
            </Button>

            {/* Preview */}
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-gray-700">
                <strong>Preview:</strong> Will generate {generateCount} unique codes for "{campaignName}"
                with ${discountValue} discount, valid for {accessDays} days each.
              </p>
            </div>
          </Card>
        )}

        {/* Manage Codes Tab */}
        {activeTab === 'manage' && (
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Manage Promo Codes</h2>

            {codes && codes.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Code</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Campaign</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Discount</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Used</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {codes.map((code) => (
                      <tr key={code.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3 font-mono text-sm text-gray-900">{code.code}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">{code.campaignName || 'N/A'}</td>
                        <td className="px-4 py-3 text-sm text-gray-700">
                          ${code.discountValue} {code.discountType === 'percentage' && '%'}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700">
                          {code.usedCount}/{code.maxUses}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              code.isActive
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {code.isActive ? '✓ Active' : '✗ Inactive'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <Button
                            onClick={() => handleToggleCode(code.id, code.isActive)}
                            size="sm"
                            className={code.isActive ? 'bg-red-600' : 'bg-green-600'}
                          >
                            {code.isActive ? 'Deactivate' : 'Activate'}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500">No promo codes generated yet</p>
              </div>
            )}
          </Card>
        )}

        {/* Analytics Tab */}
        {activeTab === 'analytics' && (
          <Card className="p-6 bg-white shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Analytics & Reports</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-600 mb-1">Total Codes Generated</p>
                <p className="text-3xl font-bold text-blue-600">{codes?.length || 0}</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-sm text-gray-600 mb-1">Active Codes</p>
                <p className="text-3xl font-bold text-green-600">
                  {codes?.filter((c) => c.isActive).length || 0}
                </p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                <p className="text-sm text-gray-600 mb-1">Total Used</p>
                <p className="text-3xl font-bold text-purple-600">
                  {codes?.reduce((sum, c) => sum + c.usedCount, 0) || 0}
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4">Campaign Summary</h3>
              {campaigns && campaigns.length > 0 ? (
                <div className="space-y-3">
                  {campaigns.map((campaign) => (
                    <div key={campaign.id} className="flex justify-between items-center p-3 bg-white rounded border">
                      <div>
                        <p className="font-semibold text-gray-900">{campaign.name}</p>
                        <p className="text-xs text-gray-500">{campaign.campaignType}</p>
                      </div>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                        {campaign.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No campaigns yet</p>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
