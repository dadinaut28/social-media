import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { authenticateUser } from "../queries";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [connectionIdentifierError, setConnectionIdentifierError] =
    useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [showServerErrorMessage, setShowServerErrorMessage] = useState(false);
  const navigate = useNavigate();

  const handleFormSubmit = async (e) => {
    setIsLoading(true);
    e.preventDefault();
    if (email && password) {
      try {
        const { status } = await authenticateUser(email, password);
        if (status === 200) {
          navigate("/");
        } else if (status === 400) {
          setConnectionIdentifierError(true);
        } else if (status === 500) {
          setShowServerErrorMessage(true);
          setTimeout(() => setShowServerErrorMessage(false), 2000);
        }
      } catch (e) {
        setError(true);
        setTimeout(() => setError(false), 2000);
      }
    }
    setIsLoading(false);
  };

  const buttonDisabled = isLoading || !email || !password;

  return (
    <div className="flex justify-center flex-2 pt-10">
      {(showServerErrorMessage || error) && (
        <div className="fixed top-5 right-5 bg-red-50 border border-red-400 text-red-500 text-sm font-medium rounded-lg px-2 py-1">
          <p>Erreur interne: veuillez réessayer plus tard.</p>
        </div>
      )}
      <div className="mt-16 flex flex-col items-center">
        <p className="text-center font-bold text-4xl">Connectez-vous</p>
        <form onSubmit={handleFormSubmit} className="flex flex-col gap-1 mt-9">
          <Input
            className="w-74 border border-gray-200 py-1 px-2.5 mt-1 rounded-lg text-sm"
            id="email"
            type="text"
            placeholder="johndoe@gmail.com"
            label="Email"
            value={email}
            onChange={setEmail}
          />
          <Input
            className="w-74 border border-gray-200 py-1 px-2.5 mt-1 rounded-lg text-sm"
            id="password"
            type="password"
            placeholder="mysec*******word"
            label="Mot de passe"
            value={password}
            onChange={setPassword}
          />
          {connectionIdentifierError && (
            <p className="text-red-500 text-sm font-semibold mt-2.5">
              Le mot de passe ou l'email est incorrect !!
            </p>
          )}
          <Button
            disabled={buttonDisabled}
            className="mt-3 bg-blue-500 font-medium rounded-xl text-white py-1 cursor-pointer disabled:opacity-50"
            content={isLoading ? "Connexion..." : "Me connecter"}
          />
        </form>

        <p className="mt-3 text-start text-sm font-medium">
          Vous n'avez pas de compte ?{" "}
          <Link className="underline text-blue-700" to="/register">
            Inscrivez-vous
          </Link>
        </p>
      </div>
    </div>
  );
}
