import { world, system, GameMode } from "@minecraft/server";
import { ModalFormData, ActionFormData } from "@minecraft/server-ui";
import { spawnSimulatedPlayer, getPlayerSkin } from "@minecraft/server-gametest";
import { SKIN_PRESETS } from "./skins.js";
import "./debug_skin.js";

const KEY = "simbots"; // dynamic property (máx. ~32 KB en total)
const GAMEMODE_NAMES = ["Survival", "Creative", "Adventure"];

// Compatible con @minecraft/server 1.x (minúscula) y 2.x (PascalCase)
const gm = (n) => GameMode[n] ?? GameMode[n.toLowerCase()];

// ---------- Persistencia ----------
function loadBots() {
  try {
    return JSON.parse(world.getDynamicProperty(KEY) ?? "[]");
  } catch {
    return [];
  }
}
function saveBots(bots) {
  world.setDynamicProperty(KEY, JSON.stringify(bots));
}

// ---------- Bots ----------
const findBot = (name) => world.getAllPlayers().find((p) => p.name === name);

async function spawnBot(data) {
  const dimension = world.getDimension(data.dimension);
  const bot = spawnSimulatedPlayer(
    { dimension, x: data.x, y: data.y, z: data.z },
    data.name,
    gm(data.gamemode)
  );
  await system.waitTicks(10);
  if (data.skin) bot.setSkin(data.skin);
  return bot;
}

// Respawnea los bots guardados al cargar el mundo
system.runTimeout(async () => {
  for (const data of loadBots()) {
    if (findBot(data.name)) continue;
    try {
      await spawnBot(data);
    } catch (e) {
      console.warn(`No se pudo respawnear ${data.name}: ${e}`);
    }
  }
}, 40);

// ---------- Menús ----------
world.afterEvents.itemUse.subscribe(({ itemStack, source: player }) => {
  if (itemStack.typeId === "minecraft:stick") mainMenu(player);
});

async function mainMenu(player) {
  const r = await new ActionFormData()
    .title("Bots")
    .button("Crear bot")
    .button("Eliminar bot")
    .show(player);
  if (r.canceled) return;
  if (r.selection === 0) createMenu(player);
  else removeMenu(player);
}

async function createMenu(player) {
  const presetNames = Object.keys(SKIN_PRESETS);
  const players = world.getAllPlayers();
  const options = [
    ...presetNames.map((n) => `Preset: ${n}`),
    ...players.map((p) => `Jugador: ${p.name}`),
  ];

  const r = await new ModalFormData()
    .title("Crear bot")
    .textField("Nombre", "Ej: Maniqui1")
    .dropdown("Skin", options, { defaultValueIndex: 0 })
    .dropdown("Gamemode", GAMEMODE_NAMES, { defaultValueIndex: 2 })
    .show(player);
  if (r.canceled) return;

  const [rawName, skinIndex, gmIndex] = r.formValues;
  const name = (rawName || "Bot").trim();

  if (findBot(name) || loadBots().some((b) => b.name === name)) {
    player.sendMessage(`§cYa existe un bot llamado "${name}".`);
    return;
  }

  try {
    const skin =
      skinIndex < presetNames.length
        ? SKIN_PRESETS[presetNames[skinIndex]]
        : getPlayerSkin(players[skinIndex - presetNames.length]);

    const { x, y, z } = player.location;
    const data = {
      name,
      gamemode: GAMEMODE_NAMES[gmIndex],
      dimension: player.dimension.id,
      x, y, z,
      skin: JSON.parse(JSON.stringify(skin)), // copia serializable
    };

    await spawnBot(data);
    saveBots([...loadBots(), data]);
    player.sendMessage(`§aBot "${name}" creado.`);
  } catch (e) {
    player.sendMessage(`§cError al crear el bot: ${e}`);
  }
}

async function removeMenu(player) {
  const bots = loadBots();
  if (bots.length === 0) {
    player.sendMessage("§7No hay bots guardados.");
    return;
  }

  const form = new ActionFormData().title("Eliminar bot");
  bots.forEach((b) => form.button(b.name));
  const r = await form.show(player);
  if (r.canceled) return;

  const { name } = bots[r.selection];
  try {
    findBot(name)?.disconnect(); // SimulatedPlayer se quita con disconnect()
  } catch (e) {
    player.sendMessage(`§cNo se pudo desconectar: ${e}`);
  }
  saveBots(bots.filter((b) => b.name !== name));
  player.sendMessage(`§7Bot "${name}" eliminado.`);
}
