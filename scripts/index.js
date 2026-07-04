import { spawnSimulatedPlayer, getPlayerSkin } from "@minecraft/server-gametest";
import { world, GameMode } from "@minecraft/server";
import { ModalFormData } from "@minecraft/server-ui";

world.afterEvents.itemUse.subscribe((event) => {
  const { itemStack, source: player } = event;
  if (itemStack.typeId === "minecraft:stick") {
    openMenu(player);
  }
});

function openMenu(player) {
  const form = new ModalFormData()
    .title("Crear Jugador Simulado")
    .textField("Nombre", "Ej: SimPlayer")
    .dropdown("Skin", ["Mi skin"], { defaultValueIndex: 0 })
    .dropdown("Gamemode", ["Survival", "Creative", "Adventure"], { defaultValueIndex: 0 });

  form.show(player).then((response) => {
    if (response.canceled) return;

    const [name, skinChoice, gamemodeChoice] = response.formValues;

    const gamemodes = [GameMode.survival, GameMode.creative, GameMode.adventure];
    const { x, y, z } = player.location;

    const simPlayer = spawnSimulatedPlayer(
      { dimension: player.dimension, x, y, z },
      name || "SimPlayer",
      gamemodes[gamemodeChoice]
    );

    if (skinChoice === 0) {
      simPlayer.setSkin(getPlayerSkin(player));
	  simulatedPlayer.chat(getPlayerSkin(player));
    }
  });
}