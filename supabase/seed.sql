-- Categorías y finalistas de los Moro TW Awards 2026.
-- Pégalo en Supabase → SQL Editor → Run, DESPUÉS de schema.sql. Ejecútalo una sola vez.
-- display_handle: @ sin arroba; en parejas y grupos van varios separados por coma
-- (la web pinta una foto por persona). display_name es el texto que se ve en grande.

insert into public.categories (name, slug, display_order) values
  ('Extranjero', 'extranjero', 1),
  ('Nuevo', 'nuevo', 2),
  ('Pick me', 'pick-me', 3),
  ('Rage bait', 'rage-bait', 4),
  ('Tirafichas', 'tirafichas', 5),
  ('NPC', 'npc', 6),
  ('Creador de memes', 'creador-de-memes', 7),
  ('Creador de space', 'creador-de-space', 8),
  ('Vive en Twitter', 'vive-en-twitter', 9),
  ('Enemies to lovers', 'enemies-to-lovers', 10),
  ('Funada del año', 'funada-del-ano', 11),
  ('Beef', 'beef', 12),
  ('Shipeo', 'shipeo', 13),
  ('Grupito', 'grupito', 14),
  ('Dúo dinámico', 'duo-dinamico', 15),
  ('Villano', 'villano', 16),
  ('Más querida', 'mas-querida', 17),
  ('Revelación', 'revelacion', 18),
  ('Mejor tuitero', 'mejor-tuitero', 19);

insert into public.finalists (category_id, display_name, display_handle)
select c.id, v.name, v.handles
from (values
  ('extranjero', '@mamak1494', 'mamak1494'),
  ('extranjero', '@alboesp', 'alboesp'),
  ('extranjero', '@TABBER_', 'TABBER_'),
  ('extranjero', '@nomedigss', 'nomedigss'),

  ('nuevo', '@lelameryama', 'lelameryama'),
  ('nuevo', '@Musabarnut', 'Musabarnut'),
  ('nuevo', '@mchiso9rask', 'mchiso9rask'),
  ('nuevo', '@badrhariih', 'badrhariih'),

  ('pick-me', '@serpengato', 'serpengato'),
  ('pick-me', '@birkinbadd1e', 'birkinbadd1e'),
  ('pick-me', '@Petrichor_BH', 'Petrichor_BH'),
  ('pick-me', '@11_rosess', '11_rosess'),

  ('rage-bait', '@apostasyenjoyer', 'apostasyenjoyer'),
  ('rage-bait', '@Hudaifis20', 'Hudaifis20'),
  ('rage-bait', '@siMuhammaddd', 'siMuhammaddd'),
  ('rage-bait', '@muhammad_ebb', 'muhammad_ebb'),

  ('tirafichas', '@yeeiisoon2', 'yeeiisoon2'),
  ('tirafichas', '@nasroabassi', 'nasroabassi'),
  ('tirafichas', '@mmdun26', 'mmdun26'),
  ('tirafichas', '@moharxycx_', 'moharxycx_'),

  ('npc', '@saintb4ss', 'saintb4ss'),
  ('npc', '@dulcinea1210', 'dulcinea1210'),
  ('npc', '@panconatayy', 'panconatayy'),
  ('npc', '@Hudaifis20', 'Hudaifis20'),

  ('creador-de-memes', '@drMoruX', 'drMoruX'),
  ('creador-de-memes', '@enzzoenzzoenzzo', 'enzzoenzzoenzzo'),
  ('creador-de-memes', '@mamak1494', 'mamak1494'),
  ('creador-de-memes', '@Hakimov1c', 'Hakimov1c'),

  ('creador-de-space', '@hibamatamoros', 'hibamatamoros'),
  ('creador-de-space', '@drMoruX', 'drMoruX'),
  ('creador-de-space', '@yeeiisoon2', 'yeeiisoon2'),
  ('creador-de-space', '@lelameryama', 'lelameryama'),

  ('vive-en-twitter', '@ariieesss_', 'ariieesss_'),
  ('vive-en-twitter', '@panconatayy', 'panconatayy'),
  ('vive-en-twitter', '@drMoruX', 'drMoruX'),
  ('vive-en-twitter', '@unusuario____', 'unusuario____'),

  ('enemies-to-lovers', '@drMoruX y @hibamatamoros', 'drMoruX,hibamatamoros'),
  ('enemies-to-lovers', '@birkinbadd1e y @yeeiisoon2', 'birkinbadd1e,yeeiisoon2'),
  ('enemies-to-lovers', '@Therimix77 y @bugs2bunnya', 'Therimix77,bugs2bunnya'),
  ('enemies-to-lovers', '@kittygirl226 y @Adamo280', 'kittygirl226,Adamo280'),

  ('funada-del-ano', 'Cuando pillaron a @2yac1n3oum hablando con varias', '2yac1n3oum'),
  ('funada-del-ano', 'Cuando funaron tanto a @simo13052 que se fue de tw', 'simo13052'),
  ('funada-del-ano', 'Los fachas diciéndole a la mora de @mchiso9rask que es mora y ella llorando que es españolita', 'mchiso9rask'),
  ('funada-del-ano', '@dam0nsalvator el del gym de Tánger', 'dam0nsalvator'),

  ('beef', '@drMoruX y @panconatayy', 'drMoruX,panconatayy'),
  ('beef', '@rwinaaspaw y @mchiso9rask', 'rwinaaspaw,mchiso9rask'),
  ('beef', '@bugs2bunnya y @Therimix77', 'bugs2bunnya,Therimix77'),
  ('beef', '@Adamo280 y @noisma9', 'Adamo280,noisma9'),

  ('shipeo', '@Therimix77 y @enzzoenzzoenzzo', 'Therimix77,enzzoenzzoenzzo'),
  ('shipeo', '@mmdun26 y @chaymaeboulmame', 'mmdun26,chaymaeboulmame'),
  ('shipeo', '@unusuario____ y @x2hxj', 'unusuario____,x2hxj'),
  ('shipeo', '@hibamatamoros y @drMoruX', 'hibamatamoros,drMoruX'),

  ('grupito', 'Las Arias', 's444riii,lmeghbouna,tfu3likk,andlusianvelvet,m3l3nd1m43rt0s'),
  ('grupito', 'Yiyas', 'meloncin7,mamak1494,Waaaliiidddd,drMoruX,_ittsyaass_,serpengato,ashofazya'),
  ('grupito', 'Drari', 'rwinaaspaw,Adamo280,ReyMokstar,Pepsiycoca,nasroabassi'),
  ('grupito', 'Joseadores', 'noisma9,anasslaflare,2yac1n3oum'),

  ('duo-dinamico', '@birkinbadd1e y @ideimane2', 'birkinbadd1e,ideimane2'),
  ('duo-dinamico', '@lelameryama y @Sxkaynaaa', 'lelameryama,Sxkaynaaa'),
  ('duo-dinamico', '@tahiaamazigh y @kittygirl226', 'tahiaamazigh,kittygirl226'),
  ('duo-dinamico', '@enzzoenzzoenzzo y @yeeiisoon2', 'enzzoenzzoenzzo,yeeiisoon2'),

  ('villano', '@thebambiii3', 'thebambiii3'),
  ('villano', '@2yac1n3oum', '2yac1n3oum'),
  ('villano', '@mchiso9rask', 'mchiso9rask'),
  ('villano', '@muhammad_ebb', 'muhammad_ebb'),

  ('mas-querida', '@Musabarnut', 'Musabarnut'),
  ('mas-querida', '@MohaChillGuy', 'MohaChillGuy'),
  ('mas-querida', '@hamza_ouin', 'hamza_ouin'),
  ('mas-querida', '@Therimix77', 'Therimix77'),

  ('revelacion', '@apostasyenjoyer', 'apostasyenjoyer'),
  ('revelacion', '@anaskitii', 'anaskitii'),
  ('revelacion', '@lelameryama', 'lelameryama'),
  ('revelacion', '@kittygirl226', 'kittygirl226'),

  ('mejor-tuitero', '@simo13052', 'simo13052'),
  ('mejor-tuitero', '@_ittsyaass_', '_ittsyaass_'),
  ('mejor-tuitero', '@drMoruX', 'drMoruX'),
  ('mejor-tuitero', '@djazayerea', 'djazayerea')
) as v(slug, name, handles)
join public.categories c on c.slug = v.slug;

-- Comprobación: debe dar 19 categorías y 76 finalistas (4 por categoría).
-- select (select count(*) from categories) cats, (select count(*) from finalists) fins;
