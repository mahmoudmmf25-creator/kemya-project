export interface Product {
id: string;
title: string;
slug: string;
description?: string;
price: number; // smallest unit
currency: string; // EGP, USD
images: string[];
vendorId: string;
stock: number;
ratingAvg?: number;
createdAt: string;
}