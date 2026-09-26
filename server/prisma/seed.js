import { PrismaClient } from "@prisma/client"; import bcrypt from "bcryptjs";
const db=new PrismaClient();
const cats=[["plumbing","Сантехника","Сантехника"],["materials","Стройматериалы","Құрылыс материалдары"],["tools","Инструменты","Құралдар"],["heating","Отопление","Жылыту"]];
const products=[
["SNT-001","Смеситель для кухни LUX","Асүйге арналған LUX араластырғыш","Хромированный однорычажный смеситель","Хромдалған бір тұтқалы араластырғыш",34990,39990,18,"https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=900",1],
["SNT-002","Раковина керамическая 60 см","60 см керамикалық қолжуғыш","Белая керамическая раковина с переливом","Ақ керамикалық қолжуғыш",42990,48990,12,"https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=900",1],
["MAT-001","Цемент М500 25 кг","M500 цементі 25 кг","Высокопрочный цемент для строительства","Құрылысқа арналған жоғары берік цемент",2890,3200,120,"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900",1],
["MAT-002","Гипсокартон влагостойкий","Ылғалға төзімді гипсокартон","Лист 1200×2500 мм","1200×2500 мм парақ",4390,null,75,"https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900",0],
["TLS-001","Перфоратор PRO 900W","PRO 900W перфоратор","3 режима, патрон SDS-plus","3 режим, SDS-plus патроны",54990,59990,9,"https://images.unsplash.com/photo-1504148455328-c376907d081c?w=900",1],
["TLS-002","Набор ключей 46 предметов","46 бөлшекті кілттер жиынтығы","Хром-ванадиевая сталь","Хром-ванадий болаты",19990,null,24,"https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=900",0],
["HEA-001","Радиатор алюминиевый 10 секций","10 секциялы алюминий радиаторы","Рабочее давление 16 бар","Жұмыс қысымы 16 бар",28990,31990,30,"https://images.unsplash.com/photo-1635274605634-96f3a75a0c0b?w=900",1],
["SNT-003","Унитаз компакт SOFT","SOFT компакт унитазы","Горизонтальный выпуск, soft-close","Көлденең шығару, soft-close",64990,null,7,"https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=900",1]
];
await db.user.upsert({where:{email:"admin@santek.kz"},update:{},create:{email:"admin@santek.kz",name:"SANTEK Admin",role:"ADMIN",password:await bcrypt.hash("Admin123!",10)}});
for(const [slug,ru,kz] of cats){await db.category.upsert({where:{slug},update:{nameRu:ru,nameKz:kz},create:{slug,nameRu:ru,nameKz:kz}})}
for(const p of products){const [sku,nru,nkz,dru,dkz,price,old,stock,image,featured]=p;const slug=sku.startsWith("SNT")?"plumbing":sku.startsWith("MAT")?"materials":sku.startsWith("TLS")?"tools":"heating";const c=await db.category.findUnique({where:{slug}});await db.product.upsert({where:{sku},update:{},create:{sku,nameRu:nru,nameKz:nkz,description:dru+" / "+dkz,price,oldPrice:old,stock,image,isFeatured:!!featured,categoryId:c.id}})}
console.log("seeded"); await db.$disconnect();