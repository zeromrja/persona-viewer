// Añade aquí tus skins. La clave es el nombre que verás en el menú.
// Estructura de PlayerSkinData: armSize, skinColor y personaPieces.

const DEFAULT_PACK = "2099de18-429a-465a-a49b-fc4710a17bb3";
const SKIN_TONE = { red: 0.2078431397676468, green: 0.2235294133424759, blue: 0.615686297416687 };

// Atajo: piece(tipo, piece_id, item_id)  ->  objeto de pieza persona
const piece = (type, id, productId = "", packId = id, isDefaultPiece = false) => ({
  type, id, packId, productId, isDefaultPiece,
});

export const SKIN_PRESETS = {
  "Ejemplo Slim": {
    armSize: "Slim",
    skinColor: SKIN_TONE,
    personaPieces: [
      piece("Mouth", "2e4341c3-c014-4114-94b5-73968230aaaf", "", DEFAULT_PACK, true),
      piece("Top", "e9be8a1f-c928-4b51-0bef-e8ea58cc9c42", "", DEFAULT_PACK, true),
      piece("Body", "7b75b1d1-1ff6-4ca7-a8d8-49e5f3b3ff97", "", DEFAULT_PACK, true),
      piece("Skeleton", "b6e896c8-a385-4284-b1f3-94696698d1e8", "", DEFAULT_PACK, true),
      piece("Eyes", "fa736c44-642f-4597-b6a1-cf2904fdee41"),
    ],
  },

  // Generado a partir de active_items del perfil ZeroMISTER JA
  "ZeroMISTER JA": {
    armSize: "Wide", // el JSON no lo trae: cámbialo a "Slim" si tu skin es slim
    skinColor: SKIN_TONE,
    personaPieces: [
      piece("Skeleton", "b6e896c8-a385-4284-b1f3-94696698d1e8", "", DEFAULT_PACK, true),
      piece("Body", "7b75b1d1-1ff6-4ca7-a8d8-49e5f3b3ff97", "", DEFAULT_PACK, true),
      piece("Skin", "f1e4c577-19ba-4d77-9222-47f145857f78", "b58dfc19-8144-4079-b8c6-49540aa6f5a7", DEFAULT_PACK),
      piece("Head", "44d94e66-d1e2-4936-b3e7-6df75905dae9", "2dbb5eea-8fb3-42e9-b2a6-08b989a2bbf7"),
      piece("Top", "cdd51ccc-a7dd-4a3c-bddb-b75081dd91f7", "b4de61b7-6022-4b3c-ae9d-4c52e7b539e8"),
      piece("Outerwear", "9bc5a435-da3f-5666-d1d0-427b8a93c231", "bab9e8a8-ef82-492f-8689-cac2263da90f"),
      piece("Bottom", "12355419-f6cf-442d-88e9-99db1507f569", "b4573a19-76ee-4437-b6e3-b7f092ad699f"),
      piece("Feet", "dd1a731d-6ee2-4550-a541-a3ad645b7ad7", "93567e9e-f210-4223-add4-217bf191d665"),
      piece("Hair", "2bb1473b-9a5c-4eae-9fd5-82302a6aa3da", "b3240bd7-b6ae-4423-b85c-fab06976f6be"),
      piece("Eyes", "ed35a3b0-480a-4c87-a7af-f12f09eeedc4", "a62b2a97-36d7-43f9-8ad3-86c8b8ec5026"),
      piece("FacialHair", "aa945765-8f45-4246-a6d9-17e4710f7af3", "e355aee1-5f1f-446a-b131-28f88be00bf9"),
      piece("Mouth", "6a039a72-19fe-478a-874d-3e5bd46f608b", "d4f67116-2c9b-4790-89d7-b2dce1e5b536"),
    ],
  },
};
