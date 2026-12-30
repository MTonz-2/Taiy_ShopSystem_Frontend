import { useEffect, useLayoutEffect, useState } from 'react';
import { authService, getPendingApiRequests } from '../services/storage';

export default function ApiLoading() {
  const [pendingRequests, setPendingRequests] = useState(getPendingApiRequests);
  const [showSlowLoadingMessage, setShowSlowLoadingMessage] = useState(false);
  const isLoading = pendingRequests > 0;

  useLayoutEffect(() => {
    const updatePendingRequests = (event) => {
      setPendingRequests(event.detail);
      if (event.detail === 0) setShowSlowLoadingMessage(false);
    };

    window.addEventListener('api-loading', updatePendingRequests);
    return () => window.removeEventListener('api-loading', updatePendingRequests);
  }, []);

  useEffect(() => {
    if (!isLoading) return undefined;

    const timer = window.setTimeout(() => setShowSlowLoadingMessage(true), 45_000);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  if (!isLoading) return null;

  const handleLoginAgain = () => {
    authService.logout();
    window.location.assign('/login');
  };

  return (
    <div className="api-loading-screen" role="status" aria-live="polite">
      <div className="api-loading-card">
        <span className="api-loading-spinner" aria-hidden="true" />
        <p>ກຳລັງໂຫຼດ...</p>
        <span>ກຳລັງໂຫຼດ... ກະລຸນາລໍຖ້າ</span>
        {showSlowLoadingMessage && (
          <div className="api-loading-warning" role="alert">
            <p>ໂຫຼດດົນເກີນ 45 ວິນາທີ, ກະລຸນາລລອງໃໝ່ອີກຄັ້ງ</p>
            <div className="api-loading-actions">
              <button type="button" onClick={handleLoginAgain}>ເຂົ້າສູ່ລະບົບໃໝ່</button>
              <button type="button" onClick={() => window.location.reload()}>ຣີໂຫຼດໃໝ່</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
