"use client";

type Inscription = {
  id: number;
  nom: string;
  email: string;
  telephone: string;
  formation: string;
  message: string;
  statut: string;
  created_at: string;
};
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";

export default function AdminPage() {
  const router = useRouter();
  const [inscriptions, setInscriptions] = useState<Inscription[]>([]);
    const [search, setSearch] = useState("");
      const [selectedInscription, setSelectedInscription] =
        useState<Inscription | null>(null);

  // Rôle « suivi » : consultation et statut seulement (migration 011).
  const [estAdmin, setEstAdmin] = useState(false);

  useEffect(() => {
    async function checkUser() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login");
        return;
      }

      const { data: profile, error } = await supabase
        .from("profiles")
        .select("role, is_active")
        .eq("id", session.user.id)
        .single();

      if (
        error ||
        !profile ||
        !["admin", "suivi"].includes(profile.role) ||
        !profile.is_active
      ) {
        await supabase.auth.signOut();
        router.push("/login");
        return;
      }

      setEstAdmin(profile.role === "admin");
      getInscriptions();
    }

    checkUser();
  }, [router]);

  async function getInscriptions() {
    const { data, error } = await supabase
      .from("inscriptions")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Erreur chargement inscriptions :", error);
      toast.error("Impossible de charger les inscriptions.");
      return;
    }

    setInscriptions(data);
  }

  async function deleteInscription(id: number) {
    const confirmation = confirm(
      "Voulez-vous vraiment supprimer cette inscription ?"
    );

    if (!confirmation) return;

    const { error } = await supabase
      .from("inscriptions")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Erreur suppression inscription :", error);
      toast.error("Impossible de supprimer la candidature.");
      return;
    }

    toast.success("Candidature supprimée.");
    getInscriptions();
  }

  const filteredInscriptions = inscriptions.filter(
    (inscription) =>
      inscription.nom
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      inscription.email
        .toLowerCase()
        .includes(search.toLowerCase())
  );
  async function updateStatut(
  id: number,
  statut: string
) {
  const { error } = await supabase
    .from("inscriptions")
    .update({ statut })
    .eq("id", id);

  if (error) {
    console.error("Erreur modification statut :", error);
    toast.error("Impossible de modifier le statut.");
    return;
  }

  toast.success("Statut mis à jour.");
  getInscriptions();
}
  function getStatusColor(statut: string) {
    switch (statut) {
      case "Nouveau":
        return "bg-yellow-100 text-yellow-800";

      case "Contacté":
        return "bg-blue-100 text-blue-800";

      case "Inscrit":
        return "bg-green-100 text-green-800";

      default:
        return "bg-gray-100 text-gray-800";
    }
  }
  const totalInscriptions = inscriptions.length;

const nouveaux = inscriptions.filter(
  (inscription) => inscription.statut === "Nouveau"
).length;

const contactes = inscriptions.filter(
  (inscription) => inscription.statut === "Contacté"
).length;

const inscrits = inscriptions.filter(
  (inscription) => inscription.statut === "Inscrit"
).length;

async function handleLogout() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("Erreur déconnexion :", error);
    toast.error("Impossible de vous déconnecter.");
    return;
  }

  toast.success("Déconnexion réussie.");
  router.push("/login");
}
function handleView(inscription: Inscription) {
  setSelectedInscription(inscription);
}
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold">
        Tableau de bord ASD
      </h1>

      <div className="mt-6 flex flex-wrap items-center gap-6">
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-5 py-3 rounded-xl hover:bg-red-700 transition-colors"
        >
          Déconnexion
        </button>
        <Link href="/admin/mot-de-passe" className="lien">
          Changer mon mot de passe
        </Link>
      </div>

      <p className="mt-4 text-slate-600">
        Gestion des inscriptions.
      </p>
      <div className="grid md:grid-cols-4 gap-6 mt-12">

        <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <p className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            👥 Total des inscriptions
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {totalInscriptions}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <p className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            🟡 Nouveaux
          </p>

          <h2 className="text-4xl font-bold mt-3 text-yellow-700">
            {nouveaux}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <p className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            📞 Contactés
          </p>

          <h2 className="text-4xl font-bold mt-3 text-blue-700">
            {contactes}
          </h2>
        </div>

        <div className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <p className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
            🎓 Inscrits
          </p>

          <h2 className="text-4xl font-bold mt-3 text-green-700">
            {inscrits}
          </h2>
        </div>

      </div>
      <div className="mt-12 overflow-x-auto">
        <div className="mt-10">
          <input
            type="text"
            placeholder="Rechercher par nom ou email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 border rounded-xl p-3"
          />
        </div>
        <table className="w-full border rounded-2xl overflow-hidden">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">Nom</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Téléphone</th>
              <th className="p-4 text-left">Formation</th>
              <th className="p-4 text-left">Statut</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInscriptions.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="p-8 text-center text-slate-500"
                >
                  {search.trim() === ""
                    ? "Aucune candidature enregistrée pour le moment."
                    : "Aucune candidature ne correspond à votre recherche."}
                </td>
              </tr>
            ) : (
              filteredInscriptions.map((inscription) => (
                <tr
                  key={inscription.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {inscription.nom}
                  </td>

                  <td className="p-4">
                    {inscription.email}
                  </td>

                  <td className="p-4">
                    {inscription.telephone}
                  </td>

                  <td className="p-4">
                    {inscription.formation}
                  </td>

                  <td className="p-4">
                    <select
                      value={inscription.statut}
                      onChange={(e) =>
                        updateStatut(
                          inscription.id,
                          e.target.value
                        )
                      }
                      className={`border rounded-lg p-2 ${getStatusColor(
                        inscription.statut
                      )}`}
                    >
                      <option value="Nouveau">
                        Nouveau
                      </option>

                      <option value="Contacté">
                        Contacté
                      </option>

                      <option value="Inscrit">
                        Inscrit
                      </option>
                    </select>
                  </td>

                  <td className="p-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleView(inscription)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Voir
                      </button>

                      {estAdmin && (
                        <button
                          onClick={() => deleteInscription(inscription.id)}
                          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                        >
                          Supprimer
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {selectedInscription && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4 pt-4 pb-20"
          onClick={() => setSelectedInscription(null)}
        >
          <div 
            className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-full overflow-y-auto p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >

            <h2 className="text-3xl font-bold mb-6">
              Détails de la candidature
            </h2>

            <div className="space-y-4">

              <p><strong>Nom :</strong> {selectedInscription.nom}</p>

              <p><strong>Email :</strong> {selectedInscription.email}</p>

              <p><strong>Téléphone :</strong> {selectedInscription.telephone}</p>

              <p><strong>Formation :</strong> {selectedInscription.formation}</p>

              <p><strong>Statut :</strong> {selectedInscription.statut}</p>
              <p>
                <strong>Date :</strong>{" "}
                {new Date(selectedInscription.created_at).toLocaleString("fr-FR")}
              </p>
              <div>
                <strong>Message :</strong>

                <div className="mt-2 border rounded-lg p-4 bg-slate-50 min-h-[120px]">
                  {selectedInscription.message || "Aucun message laissé."}
                </div>
              </div>

            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setSelectedInscription(null)}
                className="bg-slate-700 text-white px-6 py-3 rounded-xl hover:bg-slate-800"
              >
                Fermer
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}