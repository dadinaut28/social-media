import { useState } from "react";
import { getUserInvitations } from "../queries";
import { useEffect } from "react";
import { InvitationCard } from "../components/InvitationCard";

export function Invitations() {
  const [invitations, setInvitations] = useState([]);

  const loadInvitations = async () => {
    const invitations = await getUserInvitations();
    setInvitations(invitations);
  };

  useEffect(() => {
    loadInvitations();
  }, []);

  return (
    <div className="mt-15 pt-8">
      <h1 className="mt-2.5 ml-5 font-medium text-2xl">Mes invitations</h1>
      {invitations.length === 0 ? (
        <p className="text-center mt-10 text-gray-900 text-lg font-medium">
          Vous n'avez aucune invitation
        </p>
      ) : (
        <div className="mt-2.5 ml-5">
          {invitations.map((invitation) => {
            return (
              <InvitationCard
                loadInvitations={loadInvitations}
                key={invitation.id}
                invitation={invitation}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
