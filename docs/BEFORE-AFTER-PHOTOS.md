# Before & After photo slots

Each slot below is already on the Before & After page. It appears as soon as its photo
file exists in `public/images/before-after/`; empty slots stay hidden.

To fill a slot: save the photo with the filename shown (or send it to Claude to convert
and insert). Then set `treatments` (and an optional `note`) for it in
`src/data/before-after.json`.

| # | Filename | Service | Apple Notes attachment |
|---|---|---|---|
| 1 | `hydrofacial-1.webp` | Hydrofacial | `EA35A979…` |
| 2 | `microneedling-1.webp` | Microneedling | `2C76357B…` |
| 3 | `microneedling-2.webp` | Microneedling | `0BAC5C68…` |
| 4 | `custom-skincare-routine-1.webp` | Custom Skincare Routine | `4ACFD6AD…` |
| 5 | `rf-microneedling-1.webp` | RF Microneedling | `09622E23…` |
| 6 | `rf-microneedling-2.webp` | RF Microneedling | `111C4DBA…` |
| 7 | `rf-microneedling-3.webp` | RF Microneedling | `B8F71598…` |
| 8 | `rf-microneedling-4.webp` | RF Microneedling | `7719641A…` |
| 9 | `laser-hair-removal-1.webp` | Laser Hair Removal | `3F64D33C…` |
| 10 | `laser-hair-removal-2.webp` | Laser Hair Removal | `BF6F744A…` |
| 11 | `clearlift-1.webp` | ClearLift | `04551D7D…` |
| 12 | `clearlift-lips-1.webp` | ClearLift Lips | `41E8CB5B…` |
| 13 | `clearlift-lips-2.webp` | ClearLift Lips | `45403725…` |
| 14 | `rds-peel-1.webp` | RDS Peel | `7A2C4C91…` |
| 15 | `rds-peel-2.webp` | RDS Peel | `14BA894B…` |
| 16 | `rds-peel-3.webp` | RDS Peel | `AE4A9937…` |
| 17 | `ipl-dye-vl-1.webp` | IPL / DYE-VL | `D9CB3599…` |
| 18 | `ipl-dye-vl-2.webp` | IPL / DYE-VL | `88949E1C…` |
| 19 | `ipl-dye-vl-3.webp` | IPL / DYE-VL | `42A78735…` |
| 20 | `rds-peel-microneedling-1.webp` | RDS Peel + Microneedling | `CD427854…` |
| 21 | `radiance-renewal-facial-1.webp` | Radiance Renewal Facial | `C67AF1BB…` |

To add a photo that isn't listed, add a new entry to `before-after.json` with the same fields.
