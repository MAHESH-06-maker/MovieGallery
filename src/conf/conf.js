const conf = {
    MovieApiKey: String(import.meta.env.VITE_MOVIE_API_KEY),
    AppWriteURL: String(import.meta.env.VITE_APPWRITE_URL),
    AppWriteProjectID: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    AppWriteDataBaseID: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    AppWriteTableID: String(import.meta.env.VITE_APPWRITE_COLLECTION_ID),
    AppWriteBucketID: String(import.meta.env.VITE_APPWRITE_BUCKET_ID), //bucket is storgae for images 
    TinyMceAPIKey: String(import.meta.env.VITE_TINYMCE_API_KEY)
}

export default conf;

//this is to pass the API key as string only. This method is used in productiongrade application 