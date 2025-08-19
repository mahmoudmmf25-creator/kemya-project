import { PrismaClient } from "@prisma/client";
import * as argon2 from "argon2";
const prisma = new PrismaClient();
async function main() {
const admin = await prisma.user.upsert({
where: { email: "admin@kemya.local" },
update: {},
create: {
email: "admin@kemya.local",
name: "Admin",
password: await argon2.hash("admin12345"),
role: "ADMIN"
}
});
const vendorOwner = await prisma.user.upsert({
where: { email: "vendor@kemya.local" },
update: {},
create: {
email: "vendor@kemya.local",
name: "Vendor Owner",
password: await argon2.hash("vendor12345"),
role: "VENDOR"
}
});
const vendor = await prisma.vendor.upsert({
where: { ownerId: vendorOwner.id },
update: {},
create: { ownerId: vendorOwner.id, name: "Kemya Shop" }
});
for (let i = 1; i <= 12; i++) {
await prisma.product.upsert({
where: { slug: `sample-product-${i}` },
update: {},
create: {
title: `Sample Product ${i}`,
slug: `sample-product-${i}`,
price: 1000 * i,
currency: "EGP",
images: ["/images/products/sample.jpg"],
vendorId: vendor.id,
stock: 50 + i
}
});
}
console.log({ admin, vendor });
}
main().finally(() => prisma.$disconnect());