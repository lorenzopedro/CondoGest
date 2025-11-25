namespace api.models;

    // Esta classe vai "espelhar" a seção "MongoDbSettings" do seu appsettings.json
    public class MongoDbSettings
    {
        public string ConnectionString { get; set; } = null!;
        public string DatabaseName { get; set; } = null!;
    }
