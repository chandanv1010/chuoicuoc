-- Tu khoa SEO thuong la danh sach dai (nhieu cum tu cach nhau dau phay), varchar(191) khong du:
-- luu san pham bao "Data too long for column 'meta_keyword'" (MySQL 1406). Doi sang TEXT, giu nguyen du lieu.

ALTER TABLE `product_language` MODIFY `meta_keyword` TEXT COLLATE utf8mb4_unicode_ci NULL;
ALTER TABLE `product_catalogue_language` MODIFY `meta_keyword` TEXT COLLATE utf8mb4_unicode_ci NULL;
ALTER TABLE `post_language` MODIFY `meta_keyword` TEXT COLLATE utf8mb4_unicode_ci NULL;
ALTER TABLE `post_catalogue_language` MODIFY `meta_keyword` TEXT COLLATE utf8mb4_unicode_ci NULL;
ALTER TABLE `attribute_language` MODIFY `meta_keyword` TEXT COLLATE utf8mb4_unicode_ci NULL;
ALTER TABLE `attribute_catalogue_language` MODIFY `meta_keyword` TEXT COLLATE utf8mb4_unicode_ci NULL;
