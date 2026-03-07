import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcasts-repostiry";
import { StatusCodes } from "../utils/status-code";

export const serviceListEpisodes = async (): Promise<PodcastTransferModel> => {
  let responseFormat: PodcastTransferModel = {
    body: [],
    statusCode: 0,
  };

  const data = await repositoryPodcast();

  responseFormat = {
    body: data,
    statusCode: data.length !== 0 ? StatusCodes.OK : StatusCodes.NO_CONTENT,
  };

  return responseFormat;
};
