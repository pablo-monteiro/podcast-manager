import { repositoryPodcast } from "../repositories/podcasts-repostiry";
import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { StatusCodes } from "../utils/status-code";

export const serviceFilterEpisodes = async (
  podcastName: string | null | undefined,
): Promise<PodcastTransferModel> => {
  let responseFormat: PodcastTransferModel = {
    body: [],
    statusCode: 0,
  };

  const queryString = podcastName?.split("?p=")[1] || "";
  const data = await repositoryPodcast(queryString);

  responseFormat = {
    body: data,
    statusCode: data.length !== 0 ? StatusCodes.OK : StatusCodes.NO_CONTENT,
  };

  return responseFormat;
};
