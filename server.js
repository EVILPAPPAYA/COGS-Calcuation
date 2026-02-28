var http = require("http");
var fs = require("fs");
var path = require("path");

var PORT = process.env.PORT || 3000;
var DATA_FILE = path.join(__dirname, "data.json");

// Default data
var DEF = {
  ingredients: [
    {id:1,n:"Ginger",v:[{n:"UF",p:1700},{n:"Kaarvi",p:1600}],c:"Fresh",th:0,hist:[]},
    {id:2,n:"Garlic",v:[{n:"UF",p:875},{n:"PL",p:925},{n:"FL",p:900},{n:"Kaarvi",p:860}],c:"Fresh",th:0,hist:[]},
    {id:3,n:"Green Chilli",v:[{n:"UF",p:1900}],c:"Fresh",th:0,hist:[]},
    {id:4,n:"Curry Leaves",v:[{n:"PL",p:2400}],c:"Fresh",th:0,hist:[]},
    {id:5,n:"Onion",v:[{n:"PL",p:925},{n:"Ruchi Foods",p:830},{n:"FL",p:825}],c:"Fresh",th:0,hist:[]},
    {id:6,n:"Coriander Leaves",v:[{n:"FL",p:1850},{n:"AFDC",p:1650}],c:"Fresh",th:0,hist:[]},
    {id:7,n:"Mint Leaves",v:[{n:"PL",p:2400}],c:"Fresh",th:0,hist:[]},
    {id:8,n:"Curd",v:[{n:"UF",p:1570},{n:"PL",p:1700},{n:"FL",p:1525}],c:"Dairy",th:0,hist:[]},
    {id:9,n:"Salt",v:[{n:"Vagad",p:27}],c:"Spices",th:0,hist:[]},
    {id:10,n:"Turmeric",v:[{n:"Haathi Masala",p:278}],c:"Spices",th:0,hist:[]},
    {id:11,n:"Shahi Jeera",v:[{n:"HET",p:1100}],c:"Spices",th:0,hist:[]},
    {id:12,n:"Jeera",v:[{n:"HET",p:300}],c:"Spices",th:0,hist:[]},
    {id:13,n:"Coriander Seeds",v:[{n:"365 Spicery",p:230}],c:"Spices",th:0,hist:[]},
    {id:14,n:"Black Pepper",v:[{n:"Pepperin",p:740}],c:"Spices",th:0,hist:[]},
    {id:15,n:"Fennel",v:[{n:"HET",p:180}],c:"Spices",th:0,hist:[]},
    {id:16,n:"Cous Cous",v:[{n:"365 Spicery",p:1800}],c:"Grains",th:0,hist:[]},
    {id:17,n:"White Pepper",v:[{n:"Pepperin",p:1050}],c:"Spices",th:0,hist:[]},
    {id:18,n:"Garam Masala",v:[{n:"Internal",p:648}],c:"Spices",th:0,hist:[]},
    {id:19,n:"Kasuri Methi",v:[{n:"365 Spicery",p:320}],c:"Spices",th:0,hist:[]},
    {id:20,n:"Cashew Powder",v:[{n:"Thakkar Bros",p:700}],c:"Nuts",th:0,hist:[]},
    {id:21,n:"Cinnamon",v:[{n:"365 Spicery",p:495}],c:"Spices",th:0,hist:[]},
    {id:22,n:"Cardamom Powder",v:[{n:"TJK Spices",p:2550}],c:"Spices",th:0,hist:[]},
    {id:23,n:"Saffron",v:[{n:"Thakkar Bros",p:140000}],c:"Spices",th:0,hist:[]},
    {id:24,n:"Kashmiri Lal Mirch",v:[{n:"Haathi Masala",p:553}],c:"Spices",th:0,hist:[]},
    {id:25,n:"Besan",v:[{n:"Vagad",p:93.3}],c:"Grains",th:0,hist:[]},
    {id:26,n:"Amchur",v:[{n:"Haathi Masala",p:197}],c:"Spices",th:0,hist:[]},
    {id:27,n:"Black Salt",v:[{n:"Haathi Masala",p:49}],c:"Spices",th:0,hist:[]},
    {id:28,n:"Chaat Masala",v:[{n:"Internal",p:600}],c:"Spices",th:0,hist:[]},
    {id:29,n:"Badi Elaichi",v:[{n:"HET",p:2400}],c:"Spices",th:0,hist:[]},
    {id:30,n:"Cloves",v:[{n:"365 Spicery",p:1050}],c:"Spices",th:0,hist:[]},
    {id:31,n:"Star Anise",v:[{n:"HET",p:700}],c:"Spices",th:0,hist:[]},
    {id:32,n:"Mace",v:[{n:"HET",p:2800}],c:"Spices",th:0,hist:[]},
    {id:33,n:"Bay Leaves",v:[{n:"HET",p:180}],c:"Spices",th:0,hist:[]},
    {id:34,n:"Red Chilli Whole",v:[{n:"365 Spicery",p:180}],c:"Spices",th:0,hist:[]},
    {id:35,n:"Lemongrass",v:[{n:"JK Botanicals",p:170}],c:"Herbs",th:0,hist:[]},
    {id:36,n:"Kebab Chini",v:[{n:"JK Botanicals",p:1850}],c:"Spices",th:0,hist:[]},
    {id:37,n:"Pipli",v:[{n:"Yuvika",p:1600}],c:"Spices",th:0,hist:[]},
    {id:38,n:"Nutmeg",v:[{n:"HET",p:950}],c:"Spices",th:0,hist:[]},
    {id:39,n:"Berry",v:[{n:"Yuvika",p:362}],c:"Spices",th:0,hist:[]},
    {id:40,n:"Rose Petal",v:[{n:"JK Botanicals",p:590}],c:"Herbs",th:0,hist:[]},
    {id:41,n:"Khus Ki Jud",v:[{n:"JK Botanicals",p:700}],c:"Herbs",th:0,hist:[]},
    {id:42,n:"Basil",v:[{n:"365 Spicery",p:400}],c:"Herbs",th:0,hist:[]},
    {id:43,n:"Moong Daal",v:[{n:"Vagad",p:120}],c:"Grains",th:0,hist:[]},
    {id:44,n:"Walnut",v:[{n:"Thakkar Bros",p:900}],c:"Nuts",th:0,hist:[]},
    {id:45,n:"Rosemary",v:[{n:"365 Spicery",p:550}],c:"Herbs",th:0,hist:[]},
    {id:46,n:"Tamarind",v:[{n:"Urban Veggies",p:235}],c:"Fresh",th:0,hist:[]},
    {id:47,n:"Dry Dates",v:[{n:"AMS Noshcraft",p:245}],c:"Dry Fruits",th:0,hist:[]},
    {id:48,n:"Green Chilli (D)",v:[{n:"VM Biofarms",p:450}],c:"Dehydrated",th:0,hist:[]},
    {id:49,n:"Tomato (D)",v:[{n:"KOH",p:600}],c:"Dehydrated",th:0,hist:[]},
    {id:50,n:"Sumac Powder",v:[{n:"Doyen Foods",p:900},{n:"365 Spicery",p:750}],c:"Spices",th:0,hist:[]},
    {id:51,n:"Ajwain",v:[{n:"365 Spicery",p:300}],c:"Spices",th:0,hist:[]},
    {id:52,n:"Mint Powder (D)",v:[{n:"KOH",p:400},{n:"Mishran",p:380}],c:"Dehydrated",th:0,hist:[]},
    {id:53,n:"Rock Salt",v:[{n:"365 Spicery",p:60}],c:"Spices",th:0,hist:[]},
    {id:54,n:"Anardana",v:[{n:"365 Spicery",p:520}],c:"Spices",th:0,hist:[]},
    {id:55,n:"Methi Dana",v:[{n:"365 Spicery",p:150}],c:"Spices",th:0,hist:[]},
    {id:56,n:"Kalonji",v:[{n:"365 Spicery",p:360}],c:"Spices",th:0,hist:[]},
    {id:57,n:"Mustard Seeds",v:[{n:"365 Spicery",p:120}],c:"Spices",th:0,hist:[]},
    {id:58,n:"Dagad Phool",v:[{n:"365 Spicery",p:1000}],c:"Spices",th:0,hist:[]},
    {id:59,n:"Curry Leaves (D)",v:[{n:"VM Biofarms",p:500}],c:"Dehydrated",th:0,hist:[]},
    {id:60,n:"Palak",v:[{n:"KOH",p:600}],c:"Dehydrated",th:0,hist:[]},
    {id:61,n:"Oregano",v:[{n:"365 Spicery",p:1050}],c:"Herbs",th:0,hist:[]}
  ],
  recipes: [
    {id:1,n:"Paneer Tikka Masala",b:"10 kg",inter:0,i:[{d:5,q:1.5},{d:1,q:.3},{d:2,q:.4},{d:3,q:.1},{d:8,q:.8},{d:9,q:.08},{d:10,q:.03},{d:24,q:.04},{d:18,q:.05},{d:12,q:.03},{d:19,q:.02},{d:20,q:.15},{d:6,q:.1}]},
    {id:2,n:"Dal Makhani",b:"10 kg",inter:0,i:[{d:5,q:.8},{d:1,q:.25},{d:2,q:.35},{d:3,q:.08},{d:8,q:.5},{d:9,q:.1},{d:10,q:.04},{d:18,q:.04},{d:12,q:.03},{d:24,q:.03},{d:19,q:.015},{d:33,q:.01},{d:21,q:.005}]},
    {id:3,n:"Biryani Masala",b:"5 kg",inter:0,i:[{d:11,q:.15},{d:12,q:.3},{d:14,q:.2},{d:21,q:.15},{d:22,q:.08},{d:30,q:.1},{d:33,q:.08},{d:32,q:.03},{d:38,q:.04},{d:29,q:.05},{d:31,q:.06},{d:23,q:.002},{d:40,q:.05},{d:19,q:.1}]},
    {id:4,n:"Mint Chutney",b:"5 kg",inter:0,i:[{d:7,q:1.5},{d:6,q:.8},{d:3,q:.15},{d:1,q:.2},{d:2,q:.1},{d:9,q:.06},{d:12,q:.02},{d:26,q:.03},{d:46,q:.1},{d:27,q:.02}]},
    {id:5,n:"Garam Masala Blend",b:"5 kg",inter:18,i:[{d:12,q:.8},{d:13,q:.6},{d:14,q:.5},{d:21,q:.4},{d:22,q:.3},{d:30,q:.35},{d:29,q:.2},{d:38,q:.15},{d:32,q:.1},{d:33,q:.2},{d:15,q:.3},{d:31,q:.1}]},
    {id:6,n:"Chaat Masala Mix",b:"5 kg",inter:28,i:[{d:26,q:.8},{d:27,q:.6},{d:12,q:.5},{d:13,q:.4},{d:14,q:.15},{d:34,q:.2},{d:9,q:.3},{d:51,q:.15},{d:56,q:.1},{d:1,q:.05},{d:54,q:.2},{d:53,q:.3},{d:52,q:.15}]},
    {id:7,n:"Tandoori Spice Mix",b:"5 kg",inter:0,i:[{d:24,q:.8},{d:12,q:.5},{d:13,q:.4},{d:10,q:.3},{d:18,q:.3},{d:1,q:.15},{d:2,q:.1},{d:14,q:.1},{d:15,q:.1},{d:9,q:.2},{d:26,q:.1},{d:19,q:.05}]},
    {id:8,n:"Cous Cous Tabbouleh",b:"5 kg",inter:0,i:[{d:16,q:2},{d:7,q:.5},{d:6,q:.3},{d:5,q:.4},{d:46,q:.1},{d:9,q:.05},{d:14,q:.02},{d:50,q:.03},{d:42,q:.05}]},
    {id:9,n:"Kebab Spice Blend",b:"3 kg",inter:0,i:[{d:36,q:.2},{d:37,q:.15},{d:14,q:.25},{d:21,q:.1},{d:22,q:.05},{d:30,q:.1},{d:38,q:.08},{d:32,q:.04},{d:12,q:.2},{d:13,q:.15},{d:1,q:.1},{d:18,q:.15},{d:9,q:.08},{d:58,q:.02}]},
    {id:10,n:"Palak Paneer Base",b:"10 kg",inter:0,i:[{d:60,q:2},{d:5,q:1},{d:1,q:.3},{d:2,q:.4},{d:3,q:.1},{d:8,q:.4},{d:9,q:.08},{d:10,q:.03},{d:18,q:.04},{d:12,q:.03},{d:20,q:.1},{d:19,q:.02}]},
    {id:11,n:"Tamarind Date Chutney",b:"5 kg",inter:0,i:[{d:46,q:1.5},{d:47,q:1},{d:12,q:.04},{d:34,q:.03},{d:1,q:.1},{d:9,q:.06},{d:27,q:.04},{d:15,q:.02},{d:28,q:.05}]},
    {id:12,n:"Herbal Tea Blend",b:"2 kg",inter:0,i:[{d:35,q:.4},{d:40,q:.3},{d:41,q:.2},{d:42,q:.15},{d:45,q:.1},{d:22,q:.03},{d:21,q:.05},{d:15,q:.1},{d:37,q:.03},{d:14,q:.02},{d:1,q:.1}]},
    {id:13,n:"Moong Dal Chilla Mix",b:"5 kg",inter:0,i:[{d:43,q:3},{d:25,q:.5},{d:12,q:.05},{d:51,q:.04},{d:10,q:.03},{d:9,q:.1},{d:48,q:.05},{d:59,q:.03},{d:56,q:.02},{d:55,q:.02}]},
    {id:14,n:"Walnut Pesto Masala",b:"3 kg",inter:0,i:[{d:44,q:.8},{d:42,q:.4},{d:2,q:.3},{d:9,q:.05},{d:14,q:.04},{d:61,q:.1},{d:45,q:.08},{d:50,q:.03},{d:53,q:.03}]}
  ],
  updated: new Date().toISOString()
};

function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
    }
  } catch(e) { console.error("Load error:", e); }
  fs.writeFileSync(DATA_FILE, JSON.stringify(DEF, null, 2));
  return DEF;
}

function saveDataToFile(data) {
  data.updated = new Date().toISOString();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

var server = http.createServer(function(req, res) {
  var url = req.url;
  var method = req.method;

  // CORS
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (method === "OPTIONS") { res.writeHead(200); res.end(); return; }

  // API: GET data
  if (url === "/api/data" && method === "GET") {
    var data = loadData();
    res.writeHead(200, {"Content-Type":"application/json"});
    res.end(JSON.stringify(data));
    return;
  }

  // API: POST save
  if (url === "/api/save" && method === "POST") {
    var body = "";
    req.on("data", function(chunk) { body += chunk; });
    req.on("end", function() {
      try {
        var data = JSON.parse(body);
        saveDataToFile(data);
        res.writeHead(200, {"Content-Type":"application/json"});
        res.end(JSON.stringify({ok:true,updated:data.updated}));
      } catch(e) {
        res.writeHead(400, {"Content-Type":"application/json"});
        res.end(JSON.stringify({error:"Invalid JSON"}));
      }
    });
    return;
  }

  // API: POST reset
  if (url === "/api/reset" && method === "POST") {
    saveDataToFile(JSON.parse(JSON.stringify(DEF)));
    res.writeHead(200, {"Content-Type":"application/json"});
    res.end(JSON.stringify({ok:true}));
    return;
  }

  // Serve index.html for everything else
  if (url === "/" || url === "/index.html") {
    var htmlPath = path.join(__dirname, "index.html");
    if (fs.existsSync(htmlPath)) {
      res.writeHead(200, {"Content-Type":"text/html"});
      res.end(fs.readFileSync(htmlPath, "utf8"));
    } else {
      res.writeHead(404);
      res.end("index.html not found");
    }
    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, function() {
  console.log("COGS Command Center running on port " + PORT);
  console.log("Open http://localhost:" + PORT);
});
