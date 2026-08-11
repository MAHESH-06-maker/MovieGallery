import conf from '../conf/conf.js';
import { Client, ID, TablesDB, Storage, Query } from 'appwrite';

export class DatabaseService {
    client = new Client();
    tablesDB;
    bucket; //storage
    constructor() {
        this.client
            .setEndpoint(conf.AppWriteURL)
            .setProject(conf.AppWriteProjectID);

        this.tablesDB = new TablesDB(this.client);
        this.bucket = new Storage(this.client);
    }

    async createPost({ title, slug, content, featuredImage, status, userId }) {
        try {
            return await this.tablesDB.createRow({
                databaseId: conf.AppWriteDataBaseID,
                tableId: conf.AppWriteTableID,
                rowId: slug,
                data: {
                    title, content, featuredImage, status, userId,
                },
            });
        }
        catch (error) {
            console.log("Appwrite Service :: createPost :: error", error);
            throw error;
        }
    }

    async updatePost(slug, { title, content, featuredImage, status }) {
        try {
            return await this.tablesDB.updateRow({
                databaseId: conf.AppWriteDataBaseID,
                tableId: conf.AppWriteTableID,
                rowId: slug,
                data: {
                    title, content, featuredImage, status,
                },
            });
        }
        catch (error) {
            console.log("Appwrite Service :: updatePost :: error", error);
            throw error;
        }
    }

    async deletePost(slug) {
        try {
            await this.tablesDB.deleteRow({
                databaseId: conf.AppWriteDataBaseID,
                tableId: conf.AppWriteTableID,
                rowId: slug,
            });

            return true;
        } catch (error) {
            console.log("Appwrite Service :: deletePost :: error", error);
            return false;
        }
    }

    async getPost(slug) {
        try {
            return await this.tablesDB.getRow({
                databaseId: conf.AppWriteDataBaseID,
                tableId: conf.AppWriteTableID,
                rowId: slug,
            });
        } catch (error) {
            console.log("Appwrite Service :: getPost :: error", error);
            return false;
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.tablesDB.listRows({
                databaseId: conf.AppWriteDataBaseID,
                tableId: conf.AppWriteTableID,
                queries,
            });
        } catch (error) {
            console.log("Appwrite Service :: getPosts :: error", error);
            return false;
        }
    }

    async uploadFile(file) {
        try {
            return await this.bucket.createFile(
                conf.AppWriteBucketID,
                ID.unique(),
                file
            );
        } catch (error) {
            console.log("Appwrite Service :: uploadFile :: error", error);
            return false;
        }
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile(
                conf.AppWriteBucketID,
                fileId
            );

            return true;
        } catch (error) {
            console.log("Appwrite Service :: deleteFile :: error", error);
            return false;
        }
    }

    getFilePreview(fileId) {
        return this.bucket.getFilePreview(
            conf.AppWriteBucketID,
            fileId
        );
    }

    getFileView(fileId) {
        return this.bucket.getFileView(
            conf.AppWriteBucketID,
            fileId
        );
    }


}
const databaseService = new DatabaseService();
export default databaseService