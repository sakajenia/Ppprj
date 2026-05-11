import { Config } from "@remotion/cli/config";

// ProRes 4444 with alpha — what Premiere prefers for transparent overlays.
Config.setVideoImageFormat("png");
Config.setCodec("prores");
Config.setProResProfile("4444");
Config.setPixelFormat("yuva444p10le");
Config.setOverwriteOutput(true);
