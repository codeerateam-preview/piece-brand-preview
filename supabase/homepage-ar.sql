-- Arabic for the homepage strips, in her colloquial register, so an Arabic page never shows English.
update homepage_sections set subtitle_ar='ليه PIECE',
  title_ar='أربع حاجات بنلتزم بيها في كل قطعة',
  body_ar='بنختار قطع تعيش أكتر من الموسم: حاجة تستخدميها، وتلبسيها، وتوهبيها، وتفضلي محتفظة بيها بعد ما توهبيها.'
  where key='why';
update homepage_sections set subtitle_ar='المتجر', title_ar='تسوقي الكل',
  body_ar='اتفرجي حسب الصنعة، أو ابدئي باللي وصل آخر حاجة.'
  where key='shop';
update homepage_sections set subtitle_ar='لوكس متنسّقة', title_ar='تسوقي اللوك',
  body_ar='لوك كامل مبني من قطع موجودة فعلاً في المتجر وبأسعارها الحقيقية. افتحي أي قطعة تشوفيها وتضيفيها لشنطتك.'
  where key='looks';
update homepage_sections set subtitle_ar='بالحركة', title_ar='شوفيه بيتحرك',
  body_ar='فيديوهات قصيرة للقطع وهي بتتستخدم، والقطعة نفسها متوصّلة تحت.'
  where key='videos';
update homepage_sections set subtitle_ar='جوابات من PIECE',
  title_ar='أخبار من الإيدين اللي ورا القطع',
  body_ar='قطعة جديدة، أو دفعة صغيرة، أو الحكاية اللي ورا حاجة عملناها. جواب قصير كل فترة، مش أكتر.',
  cta_label_ar='اشتركي'
  where key='newsletter';
select key, subtitle_ar, title_ar, length(body_ar) as body_ar_len from homepage_sections order by sort;
