// cspell:ignore microcms
import type {
    MicroCMSImage,
    MicroCMSListContent,
    MicroCMSQueries,
} from "microcms-js-sdk";
import { getMicroCMSClient } from "../../lib/microcms";

export type Member = {
    name: string;
    position: string;
    profile: string;
    image: MicroCMSImage;
} & MicroCMSListContent;
export type Category = {
    name: string;
} & MicroCMSListContent;

export type News = {
    title: string;
    description: string;
    content: string;
    thumbnail?: MicroCMSImage;
    category: Category;
} & MicroCMSListContent;

export const client = getMicroCMSClient();

export const getMemberList = async (queries?: MicroCMSQueries) => {
    const listData = await client.getList<Member>({
        endpoint: "members",
        queries,
    });
    return listData;
};

export const getNewsList = async (queries?: MicroCMSQueries) => {
    const listData = await client.getList<News>({
        endpoint: "news",
        queries,
    });
    return listData;
};