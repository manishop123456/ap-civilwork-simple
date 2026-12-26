// Everything the client may want to change is here. After editing, run:  node build.mjs

export const SITE = 'AP Civilworks';
export const EMAIL = 'apcivilwork@gmail.com';
// Web3Forms key made with the address above (web3forms.com). While empty, the form opens the visitor's email app.
export const FORM_KEY = '';
// To confirm with the client: Kumawat (their brief) or Kumavat (GST certificate).
export const FOUNDER = 'Amar Singh Kumawat';
export const ADDRESS = ['C-23, Prathamesh Co-op. Hsg. Soc. Ltd., Plot No. 84,', 'Gorai-1, Borivali (W), Mumbai 400091'];

// id for links, name, text, photo in img/service/, caption
export const SERVICES = [
['tile','Tile Installation','Floor and wall tiles, set to one line so the joints run straight from the floor up the wall.','tile','Café with plank flooring and stone-clad walls'],
['marble','Marble Installation','Marble flooring and wall panels. Slabs cut from one block are opened like a book, so the veins mirror across the joint.','marble','Lift lobby lined with veined marble'],
['granite','Granite and Stone Works','Natural stone for the places that take the most wear: steps, thresholds, counters and entrances.','granite','Entrance with walls and threshold in one stone'],
['cladding','Stone Cladding','Interior and exterior walls and columns faced in stone, course over course.','cladding','Stone-clad columns, 96 Tagore, Santacruz'],
['flooring','Flooring Solutions','Complete floors with their patterns, borders and surface finish.','flooring','Banded stone paving, 96 Tagore, Santacruz'],
['special','Specialised Fixing Works','Cutting, fitting and finishing where a straight tile will not do: medallions, curves and awkward corners.','special','Column with a cut diamond pattern, 96 Tagore']];

export const STEPS = [
['Level','Nothing sits flat on a bad base. The screed is checked for level before a single stone comes up.'],
['Dry Lay','Every piece is placed loose first, so the veins, shades and cuts are settled before the adhesive is mixed.'],
['Fix','Each piece is bedded, tapped down and lined up, one after another, until the edges meet.'],
['Inlay','The joints are filled. On this floor they are brass.'],
['Polish','The surface is ground and buffed until the floor gives the light back.']];

// From the company's E-profile
export const WHY = [
['20+ Years of Experience','Extensive industry knowledge, and a founder with more than 34 years in construction.'],
['Quality Workmanship','Attention to every detail.'],
['Complete Solutions','Civil work, interiors and renovation from one contractor.'],
['Timely Execution','Efficient project management.'],
['Trust and Transparency','Honest and reliable service.'],
['Pan-India Reach','Projects completed in Mumbai, Nagothane, Vadodara and Hyderabad.']];

// date, award, given by, photo in img/awards/. Read from the certificates and the trophy.
export const AWARDS = [
['August 2025','Contractor of the Month','Viceroy Properties','contractor-of-the-month-2025'],
['August 2025','The Key Contributor Award','Viceroy Properties','key-contributor-2025'],
['August 2023','Quality Champion of the Month','Viceroy Properties','quality-champion-2023']];

// People to show under the team photo: ['Full name','Role'],  Empty until the client sends them.
export const TEAM = [];

// Real quotes only: ['What they said.','Name','Role, Company'],  The section appears on the home page when this has entries.
export const TESTIMONIALS = [];

// Projects under execution: ['Name','Developer','Area','photo id in img/projects/'],  The section appears when this has entries.
export const ONGOING = [];

// id, name, developer, area, filter, photo (0 = no clean photo yet, shown as a name tile)
export const PROJECTS = [
["evara","Evara","Kolte Patil Developers","Borivali West","Borivali",1],
["savana","Savana","Viceroy Properties","Kandivali","Kandivali",1],
["anmol","Anmol Fortune","The Wadhwa Group","Goregaon West","Goregaon",1],
["verve","Verve","Kolte Patil Developers","Goregaon West","Goregaon",1],
["karmvir","Karmvir Group project","Karmvir Group","Goregaon East","Goregaon",1],
["suntecity","Sunteck City","Sunteck Realty","Ram Mandir","Ram Mandir",1],
["patelmum","Patel Engineering office","Patel Engineering","Jogeshwari","Jogeshwari",1],
["rna","RNA, Milat Nagar","RNA Builders","Andheri West","Andheri",1],
["luma","Luma","Dynamix Group","Andheri East","Andheri",1],
["omnivash","Om Nivash","The Wadhwa Group","Juhu","Juhu",1],
["woodstock","Woodstock Gardens","Woodstock Group","Juhu","Juhu",1],
["ibsnor","Ibsnor","Radius Developers","Santacruz West","Santacruz",0],
["alora","Alora","Kolte Patil Developers","Santacruz East","Santacruz",0],
["tagore","96 Tagore","Notandas Realty","Santacruz","Santacruz",1],
["vashu","Vashu Kamal","The Wadhwa Group","Bandra West","Bandra",1],
["casapali","Casa Pali","Notandas Realty","Bandra West","Bandra",1],
["bkc28","BKC 28","Shapoorji Pallonji Group","Bandra East","Bandra",1],
["onebkc","One BKC","Radius Developers","BKC","BKC",1],
["capital","The Capital","The Wadhwa Group","BKC","BKC",1],
["signature","Signature Island","Sunteck Realty","BKC","BKC",1],
["zinnia","Zinnia CHS","Prince Care Realty","Mahim West","Mahim",0],
["south25","25 South","","Prabhadevi","Prabhadevi",1],
["ncp","NCP","Lodha Developers","Wadala","Wadala",1],
["silverarch","Silver Arch","","Nepean Sea Road","Nepean Sea Road",1],
["patelchambers","Patel Chambers","Patel Engineering","Fort","Fort",1],
["reliance","Reliance Guest House","Reliance Industries","Nagothane","Beyond Mumbai",1],
["lnt","L&T Knowledge City","Larsen & Toubro","Vadodara, Gujarat","Beyond Mumbai",1],
["patelhyd","Patel Engineering office","Patel Engineering","Hyderabad","Beyond Mumbai",1],
["seamount","Sea Mount","Lodha Developers","","Other sites",1],
["imperial","Imperial Heights","Radius Developers","","Other sites",1],
["somaiya","Somaiya Hostel","Mehta Jaising Builders","","Other sites",1]];
// Shown on the home page
export const FEATURED = ['ncp','suntecity','casapali','south25'];
// More photos of one project: img/<id>/<n>.webp and <n>-s.webp
export const GALLERY = {tagore: ['Stone-faced columns at the entrance','Boundary wall with the building name','Lobby with the reception wall and marble floor','Reception wall and lit display niche','Drop-off court with banded stone paving','Column with a cut diamond pattern']};

// In the client's order. s = logo width as % of its tile. tile = tile colour for white logos. No logo = name in type.
export const CLIENTS = [
{"name":"Lodha Developers Limited","tier":"best","logo":"lodha-developers-limited","w":640,"h":101,"s":76,"tile":"#0d0d0d"},
{"name":"The Wadhwa Group","tier":"best","logo":"the-wadhwa-group","w":290,"h":46,"s":76},
{"name":"Notandas Realty","tier":"best","logo":"notandas-realty","w":500,"h":205,"s":53},
{"name":"Viceroy Properties LLP","tier":"best","logo":"viceroy-properties-llp","w":613,"h":138,"s":72},
{"name":"Reliance Industries Ltd.","tier":"best","logo":"reliance-industries-ltd","w":640,"h":444,"s":41},
{"name":"Shapoorji Pallonji Group","tier":"better","logo":"shapoorji-pallonji-group","w":264,"h":148,"s":46},
{"name":"Kolte Patil Developers","tier":"better","logo":"kolte-patil-developers","w":115,"h":111,"s":35},
{"name":"MJ Shah Group","tier":"better","logo":"mj-shah-group","w":408,"h":158,"s":55},
{"name":"M S Realty Developers","tier":"better","logo":"m-s-realty-developers","w":630,"h":314,"s":48},
{"name":"Dynamix Group","tier":"better","logo":"dynamix-group","w":530,"h":351,"s":42},
{"name":"Mehta Jaising Builders LLP","tier":"better","logo":"mehta-jaising-builders-llp","w":281,"h":50,"s":76},
{"name":"Radius Developers LLP","tier":"better","logo":"radius-developers-llp","w":171,"h":47,"s":65},
{"name":"Sunteck Realty Ltd.","tier":"better","logo":"sunteck-realty-ltd","w":386,"h":111,"s":64},
{"name":"Patel Engineering Ltd.","tier":"better","logo":"patel-engineering-ltd","w":394,"h":208,"s":47},
{"name":"Zeus Housing Company","tier":"better"},
{"name":"Mayur Farms, Karjat","tier":"good"},
{"name":"Marwah Steels Pvt. Ltd.","tier":"good"},
{"name":"Sumer Group","tier":"good"},
{"name":"Prince Care Realty","tier":"good","logo":"prince-care-realty","w":259,"h":74,"s":64},
{"name":"Larsen & Toubro Limited","tier":"good","logo":"larsen-and-toubro-limited","w":225,"h":225,"s":34},
{"name":"RNA Builders Limited","tier":"good","logo":"rna-builders-limited","w":401,"h":401,"s":34},
{"name":"Vakratunda Buildcon Pvt. Ltd.","tier":"good"},
{"name":"Hubtown Limited","tier":"good","logo":"hubtown-limited","w":512,"h":64,"s":76},
{"name":"Shah Constructions","tier":"good","logo":"shah-constructions","w":497,"h":91,"s":76},
{"name":"Woodstock Group","tier":"good","logo":"woodstock-group","w":281,"h":246,"s":37,"tile":"#293541"},
{"name":"Fankaar Interiors, Delhi","tier":"good"}];
