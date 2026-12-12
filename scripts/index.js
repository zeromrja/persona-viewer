import { world, GameMode } from "@minecraft/server";
import { ModalFormData } from "@minecraft/server-ui";
import { spawnSimulatedPlayer, getPlayerSkin } from "@minecraft/server-gametest";

// Con @minecraft/server 1.x usa GameMode.survival / creative / adventure (minúscula)
const GAMEMODES = [GameMode.Survival, GameMode.Creative, GameMode.Adventure];

world.afterEvents.itemUse.subscribe(({ itemStack, source: player }) => {
  if (itemStack.typeId === "minecraft:stick") {
    openMenu(player);
  }
});

function openMenu(player) {
  const players = world.getAllPlayers();
  const names = players.map((p) => p.name);

  new ModalFormData()
    .title("Crear Jugador Simulado")
    .textField("Nombre", "Ej: SimPlayer")
    .dropdown("Copiar skin de", names, {
      defaultValueIndex: Math.max(0, names.indexOf(player.name)),
    })
    .dropdown("Gamemode", ["Survival", "Creative", "Adventure"], {
      defaultValueIndex: 0,
    })
    .show(player)
    .then((response) => {
      if (response.canceled) return;

      const [name, skinIndex, gamemodeIndex] = response.formValues;
      const skinSource = players[skinIndex];
      const { x, y, z } = player.location;

      try {
        const simPlayer = spawnSimulatedPlayer(
          { dimension: player.dimension, x, y, z },
          name || "SimPlayer",
          GAMEMODES[gamemodeIndex]
        );
        simPlayer.setSkin(getPlayerSkin(skinSource));
      } catch (e) {
        player.sendMessage(`§cError al crear el jugador simulado: ${e}`);
      }
    })
    .catch((e) => {
      player.sendMessage(`§cError en el formulario: ${e}`);
    });
}
