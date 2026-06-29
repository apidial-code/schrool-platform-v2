import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Loader2, AlertCircle, Mail } from 'lucide-react';

export default function VerifyEnrollment() {
  const [, navigate] = useLocation();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Extract token from URL
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get('token');
    
    if (!urlToken) {
      setStatus('error');
      setMessage('Verification link is missing or invalid.');
      return;
    }

    setToken(urlToken);

    // Redirect to the verification endpoint
    // The server will handle verification and redirect to dashboard
    const verificationUrl = `/api/enrollment/verify/${urlToken}`;
    console.log('[VerifyEnrollment] Redirecting to verification endpoint:', verificationUrl);
    window.location.href = verificationUrl;
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6">
          <div className="flex flex-col items-center gap-4">
            {status === 'loading' && (
              <>
                <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
                <h2 className="text-xl font-bold text-gray-900">Verifying Your Email</h2>
                <p className="text-center text-gray-600">
                  Please wait while we verify your enrollment and log you in...
                </p>
              </>
            )}

            {status === 'success' && (
              <>
                <CheckCircle2 className="w-12 h-12 text-green-600" />
                <h2 className="text-xl font-bold text-gray-900">Email Verified!</h2>
                <p className="text-center text-gray-600">
                  Your email has been verified successfully. Redirecting to your dashboard...
                </p>
              </>
            )}

            {status === 'error' && (
              <>
                <AlertCircle className="w-12 h-12 text-red-600" />
                <h2 className="text-xl font-bold text-gray-900">Verification Failed</h2>
                <p className="text-center text-gray-600">{message}</p>
                <Button onClick={() => navigate('/')} className="w-full mt-4">
                  Return to Home
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
