namespace UserManagement.Server.Models
{
    public class GetSeatMapDetails
    {
        public List<GetSeatMapDetailsList> GetSeatMapDetailsLists { get; set; }
    }

    public class GetSeatMapDetailsList
    {
        public string UnitKey { get; set; }
        public string Designator { get; set; }
        public string Assignable { get; set; }
    }
}