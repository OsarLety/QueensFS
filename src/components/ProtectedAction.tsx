// src/components/ProtectedAction.tsx
import React, { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import AuthModal from "./AuthModal";

interface ProtectedActionProps {
  children: React.ReactNode;
  action: () => void;
  message?: string;
}

const ProtectedAction: React.FC<ProtectedActionProps> = ({
  children,
  action,
  message = "Necesitas iniciar sesión para realizar esta acción",
}) => {
  const { user } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleClick = () => {
    if (user) {
      action();
    } else {
      setShowAuthModal(true);
    }
  };

  return (
    <>
      <div
        onClick={handleClick}
        style={{ cursor: user ? "pointer" : "pointer" }}
      >
        {children}
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          // Después de login exitoso, ejecutar la acción
          action();
        }}
      />
    </>
  );
};

export default ProtectedAction;
