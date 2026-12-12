import { world } from "@minecraft/server";
import { getPlayerSkin } from "@minecraft/server-gametest";

// Usa una blaze_rod para volcar la skin real del jugador
world.afterEvents.itemUse.subscribe(({ itemStack, source: player }) => {
  if (itemStack.typeId !== "minecraft:blaze_rod") return;

  try {
    const skin = getPlayerSkin(player);
    const pieces = skin.personaPieces ?? [];

    // 1) Resumen corto: ¿hay campos de color además de skinColor?
    const pieceKeys = [...new Set(pieces.flatMap((p) => Object.keys(p)))];
    player.sendMessage(
      [
        "§e[DEBUG] Campos de la skin: §f" + Object.keys(skin).join(", "),
        "§e[DEBUG] Campos de cada pieza: §f" + pieceKeys.join(", "),
        `§e[DEBUG] Piezas: §f${pieces.length}`,
      ].join("\n")
    );

    // 2) JSON completo: al registro de contenido y al chat en trozos
    const json = JSON.stringify(skin);
    console.warn(`[SKIN JSON] ${json}`);
    for (let i = 0; i < json.length; i += 400) {
      player.sendMessage("§7" + json.slice(i, i + 400));
    }
  } catch (e) {
    player.sendMessage(`§c[DEBUG] Error: ${e}`);
  }
});
