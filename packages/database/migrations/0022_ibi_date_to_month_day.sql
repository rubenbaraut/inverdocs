-- El IBI se cobra cada año en el mismo día: no tiene sentido pedir un año
-- concreto. Convierte los valores existentes de 'YYYY-MM-DD' a 'MM-DD'
-- (conserva el día y el mes, solo se pierde el año, que no aportaba nada).
-- No cambia el tipo de columna (sigue siendo texto), solo el contenido.
UPDATE `assets` SET `property_ibi_payment_date` = substr(`property_ibi_payment_date`, 6, 5)
  WHERE `property_ibi_payment_date` IS NOT NULL AND length(`property_ibi_payment_date`) = 10;
--> statement-breakpoint
UPDATE `assets` SET `property_ibi_payment_date_2` = substr(`property_ibi_payment_date_2`, 6, 5)
  WHERE `property_ibi_payment_date_2` IS NOT NULL AND length(`property_ibi_payment_date_2`) = 10;
