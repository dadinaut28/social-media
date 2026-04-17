import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { createUser } from "../queries";
import { Link, useNavigate } from "react-router";

export function Register() {
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("masculin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showMissingEntryMessage, setShowMissingEntryMessage] = useState(false);
  const [showRegistrationSuccessMessage, setShowRegistrationSuccessMessage] =
    useState(false);
  const [showServerErrorMessage, setShowServerErrorMessage] = useState(false);

  const navigate = useNavigate();

  const registerUser = async (e) => {
    try {
      e.preventDefault();

      if (firstname && lastname && dateOfBirth && gender && email && password) {
        setIsLoading(true);
        const status = await createUser(
          firstname,
          lastname,
          dateOfBirth,
          email,
          password,
          gender,
        );
        if (status === 201) {
          setShowRegistrationSuccessMessage(true);
          setTimeout(() => {
            setShowRegistrationSuccessMessage(false);
            navigate("/login");
          }, 2000);
        } else if (status === 500) {
          setShowServerErrorMessage(true);
          setTimeout(() => setShowServerErrorMessage(false), 2500);
        }
        setIsLoading(false);
      } else {
        setShowMissingEntryMessage(true);
        setTimeout(() => setShowMissingEntryMessage(false), 2500);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const buttonDisabled =
    isLoading ||
    !firstname ||
    !lastname ||
    !dateOfBirth ||
    !gender ||
    !email ||
    !password;

  return (
    <div className="flex justify-center flex-2 h-screen">
      {showMissingEntryMessage && (
        <div className="fixed top-5 right-5 bg-red-50 border border-red-400 text-red-500 text-sm font-medium rounded-lg px-2 py-1">
          <p>Vous devez remplir tous les champs.</p>
        </div>
      )}
      {showRegistrationSuccessMessage && (
        <div className="fixed top-5 right-5 bg-blue-50 border border-blue-400 text-blue-500 text-sm font-medium rounded-lg px-2 py-1">
          <p>Inscription réussie</p>
        </div>
      )}
      {showServerErrorMessage && (
        <div className="fixed top-5 right-5 bg-red-50 border border-red-400 text-red-500 text-sm font-medium rounded-lg px-2 py-1">
          <p>Erreur interne: veuillez réessayer plus tard.</p>
        </div>
      )}
      <div className="mt-8 flex flex-col items-center">
        <p className="text-center font-bold text-4xl mb-4">Inscrivez-vous</p>
        <form onSubmit={registerUser} className="flex flex-col mt-9">
          <div className="flex gap-5">
            <div>
              <Input
                className="w-56 border border-gray-200 py-1 px-2.5 mt-1 rounded-lg text-sm"
                id="firstname"
                type="text"
                placeholder="Jane"
                label="Prénom"
                value={firstname}
                onChange={setFirstname}
              />
              <Input
                className="w-56 border border-gray-200 py-1 px-2.5 mt-1 rounded-lg text-sm"
                id="lastname"
                type="text"
                placeholder="Doe"
                label="Nom"
                value={lastname}
                onChange={setLastname}
              />
              <Input
                className="w-56 border border-gray-200 py-1 px-2.5 mt-1 rounded-lg text-sm"
                id="email"
                type="text"
                placeholder="janedoe@gmail.com"
                label="Email"
                value={email}
                onChange={setEmail}
              />
            </div>
            <div>
              <Input
                className="w-56 border border-gray-200 py-1 px-2.5 mt-1 rounded-lg text-sm"
                id="password"
                type="password"
                placeholder="supersecurepass***d"
                label="Mot de passe"
                value={password}
                onChange={setPassword}
              />
              <Input
                className="w-56 border border-gray-200 py-1 px-2.5 mt-1 rounded-lg text-sm"
                id="date-of-birth"
                type="date"
                placeholder="28/08/2004"
                label="Date de naissance"
                value={dateOfBirth}
                onChange={setDateOfBirth}
              />
              {/* <Input
                className="w-56 border border-gray-200 py-1 px-2.5 mt-1 rounded-lg text-sm"
                id="gender"
                type="text"
                placeholder="masculin"
                label="Genre"
                value={gender}
                onChange={setGender}
              /> */}
              <label>
                <span className="text-gray-500 font-medium">Genre</span> <br />
                <select
                  className="mt-1 border border-gray-200 rounded-lg w-56 py-1 text-sm "
                  onChange={(e) => {
                    setGender(e.target.value);
                  }}
                  name="gender"
                  id="gender"
                >
                  <option value="Masculin">Masculin</option>
                  <option value="Féminin">Féminin</option>
                </select>
              </label>
            </div>
          </div>
          <Button
            disabled={buttonDisabled}
            content={isLoading ? "Inscription..." : "M'inscrire"}
            className={`mt-4 ${buttonDisabled && "opacity-50"} bg-blue-500 font-semibold text-white py-1 rounded-xl`}
          />
        </form>
        <p className="mt-5 font-medium text-gray-700">
          Vous avez déjà un compte ?{" "}
          <Link className="underline text-blue-700" to="/login">
            Connectez-vous
          </Link>
        </p>
      </div>
    </div>
  );
}
