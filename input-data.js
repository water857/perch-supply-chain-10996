/* Original deterministic synthetic inputs; no real business information. */
(function(root){
const data = {
  "as_of": "2026-12-28",
  "warehouses": [
    {
      "id": "N",
      "name": "北湾仓",
      "region": "North Bay"
    },
    {
      "id": "E",
      "name": "东港仓",
      "region": "East Harbor"
    },
    {
      "id": "S",
      "name": "南岭仓",
      "region": "South Ridge"
    }
  ],
  "skus": [
    {
      "id": "P-101",
      "name": "松木收纳盒"
    },
    {
      "id": "P-202",
      "name": "布艺置物袋"
    },
    {
      "id": "P-303",
      "name": "竹制笔架"
    },
    {
      "id": "P-404",
      "name": "简木托盘"
    }
  ],
  "orders": [
    {
      "id": "SO-001",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-01",
      "due": "2026-12-12",
      "shipped": "2026-12-12",
      "ordered": 10,
      "fulfilled": 10
    },
    {
      "id": "SO-002",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-02",
      "due": "2026-12-13",
      "shipped": "2026-12-13",
      "ordered": 10,
      "fulfilled": 10
    },
    {
      "id": "SO-003",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-03",
      "due": "2026-12-14",
      "shipped": "2026-12-14",
      "ordered": 10,
      "fulfilled": 10
    },
    {
      "id": "SO-004",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-04",
      "due": "2026-12-15",
      "shipped": "2026-12-15",
      "ordered": 10,
      "fulfilled": 10
    },
    {
      "id": "SO-005",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-05",
      "due": "2026-12-16",
      "shipped": "2026-12-16",
      "ordered": 10,
      "fulfilled": 10
    },
    {
      "id": "SO-006",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-06",
      "due": "2026-12-17",
      "shipped": "2026-12-17",
      "ordered": 10,
      "fulfilled": 10
    },
    {
      "id": "SO-007",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-07",
      "due": "2026-12-18",
      "shipped": "2026-12-18",
      "ordered": 10,
      "fulfilled": 10
    },
    {
      "id": "SO-008",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-08",
      "due": "2026-12-19",
      "shipped": "2026-12-19",
      "ordered": 10,
      "fulfilled": 10
    },
    {
      "id": "SO-009",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-09",
      "due": "2026-12-20",
      "shipped": "2026-12-22",
      "ordered": 10,
      "fulfilled": 8
    },
    {
      "id": "SO-010",
      "warehouse": "N",
      "sku": "P-101",
      "created": "2026-12-10",
      "due": "2026-12-21",
      "shipped": "2026-12-23",
      "ordered": 10,
      "fulfilled": 8
    },
    {
      "id": "SO-011",
      "warehouse": "N",
      "sku": "P-202",
      "created": "2026-12-04",
      "due": "2026-12-07",
      "shipped": null,
      "ordered": 8,
      "fulfilled": 0
    },
    {
      "id": "SO-012",
      "warehouse": "N",
      "sku": "P-303",
      "created": "2026-12-11",
      "due": "2026-12-15",
      "shipped": null,
      "ordered": 21,
      "fulfilled": 0
    },
    {
      "id": "SO-013",
      "warehouse": "N",
      "sku": "P-404",
      "created": "2026-12-18",
      "due": "2026-12-23",
      "shipped": "2026-12-25",
      "ordered": 34,
      "fulfilled": 34
    },
    {
      "id": "SO-014",
      "warehouse": "E",
      "sku": "P-101",
      "created": "2026-12-01",
      "due": "2026-12-07",
      "shipped": "2026-12-09",
      "ordered": 10,
      "fulfilled": 10
    },
    {
      "id": "SO-015",
      "warehouse": "E",
      "sku": "P-202",
      "created": "2026-12-08",
      "due": "2026-12-15",
      "shipped": "2026-12-14",
      "ordered": 23,
      "fulfilled": 22
    },
    {
      "id": "SO-016",
      "warehouse": "E",
      "sku": "P-303",
      "created": "2026-12-15",
      "due": "2026-12-18",
      "shipped": "2026-12-17",
      "ordered": 36,
      "fulfilled": 36
    },
    {
      "id": "SO-017",
      "warehouse": "E",
      "sku": "P-404",
      "created": "2026-12-22",
      "due": "2026-12-26",
      "shipped": "2026-12-25",
      "ordered": 12,
      "fulfilled": 12
    },
    {
      "id": "SO-018",
      "warehouse": "S",
      "sku": "P-101",
      "created": "2026-12-05",
      "due": "2026-12-10",
      "shipped": null,
      "ordered": 25,
      "fulfilled": 0
    },
    {
      "id": "SO-019",
      "warehouse": "S",
      "sku": "P-202",
      "created": "2026-12-12",
      "due": "2026-12-18",
      "shipped": null,
      "ordered": 38,
      "fulfilled": 0
    },
    {
      "id": "SO-020",
      "warehouse": "S",
      "sku": "P-303",
      "created": "2026-12-19",
      "due": "2026-12-26",
      "shipped": "2026-12-28",
      "ordered": 14,
      "fulfilled": 14
    },
    {
      "id": "SO-021",
      "warehouse": "S",
      "sku": "P-404",
      "created": "2026-12-02",
      "due": "2026-12-05",
      "shipped": "2026-12-07",
      "ordered": 27,
      "fulfilled": 27
    },
    {
      "id": "SO-022",
      "warehouse": "N",
      "sku": "P-202",
      "created": "2026-12-09",
      "due": "2026-12-13",
      "shipped": "2026-12-12",
      "ordered": 40,
      "fulfilled": 40
    },
    {
      "id": "SO-023",
      "warehouse": "N",
      "sku": "P-303",
      "created": "2026-12-16",
      "due": "2026-12-21",
      "shipped": "2026-12-20",
      "ordered": 16,
      "fulfilled": 15
    },
    {
      "id": "SO-024",
      "warehouse": "N",
      "sku": "P-404",
      "created": "2026-12-23",
      "due": "2026-12-29",
      "shipped": "2026-12-28",
      "ordered": 29,
      "fulfilled": 29
    },
    {
      "id": "SO-025",
      "warehouse": "E",
      "sku": "P-101",
      "created": "2026-12-06",
      "due": "2026-12-13",
      "shipped": null,
      "ordered": 42,
      "fulfilled": 0
    },
    {
      "id": "SO-026",
      "warehouse": "E",
      "sku": "P-202",
      "created": "2026-12-13",
      "due": "2026-12-16",
      "shipped": null,
      "ordered": 18,
      "fulfilled": 0
    },
    {
      "id": "SO-027",
      "warehouse": "E",
      "sku": "P-303",
      "created": "2026-12-20",
      "due": "2026-12-24",
      "shipped": "2026-12-26",
      "ordered": 31,
      "fulfilled": 30
    },
    {
      "id": "SO-028",
      "warehouse": "E",
      "sku": "P-404",
      "created": "2026-12-03",
      "due": "2026-12-08",
      "shipped": "2026-12-10",
      "ordered": 44,
      "fulfilled": 44
    },
    {
      "id": "SO-029",
      "warehouse": "S",
      "sku": "P-101",
      "created": "2026-12-10",
      "due": "2026-12-16",
      "shipped": "2026-12-15",
      "ordered": 20,
      "fulfilled": 20
    },
    {
      "id": "SO-030",
      "warehouse": "S",
      "sku": "P-202",
      "created": "2026-12-17",
      "due": "2026-12-24",
      "shipped": "2026-12-23",
      "ordered": 33,
      "fulfilled": 33
    },
    {
      "id": "SO-031",
      "warehouse": "S",
      "sku": "P-303",
      "created": "2026-12-24",
      "due": "2026-12-27",
      "shipped": "2026-12-26",
      "ordered": 9,
      "fulfilled": 8
    },
    {
      "id": "SO-032",
      "warehouse": "S",
      "sku": "P-404",
      "created": "2026-12-07",
      "due": "2026-12-11",
      "shipped": null,
      "ordered": 22,
      "fulfilled": 0
    },
    {
      "id": "SO-033",
      "warehouse": "N",
      "sku": "P-202",
      "created": "2026-12-14",
      "due": "2026-12-19",
      "shipped": null,
      "ordered": 35,
      "fulfilled": 0
    },
    {
      "id": "SO-034",
      "warehouse": "N",
      "sku": "P-303",
      "created": "2026-12-21",
      "due": "2026-12-27",
      "shipped": "2026-12-28",
      "ordered": 11,
      "fulfilled": 11
    },
    {
      "id": "SO-035",
      "warehouse": "N",
      "sku": "P-404",
      "created": "2026-12-04",
      "due": "2026-12-11",
      "shipped": "2026-12-13",
      "ordered": 24,
      "fulfilled": 23
    },
    {
      "id": "SO-036",
      "warehouse": "E",
      "sku": "P-101",
      "created": "2026-12-11",
      "due": "2026-12-14",
      "shipped": "2026-12-13",
      "ordered": 37,
      "fulfilled": 37
    },
    {
      "id": "SO-037",
      "warehouse": "E",
      "sku": "P-202",
      "created": "2026-12-18",
      "due": "2026-12-22",
      "shipped": "2026-12-21",
      "ordered": 13,
      "fulfilled": 13
    },
    {
      "id": "SO-038",
      "warehouse": "E",
      "sku": "P-303",
      "created": "2026-12-01",
      "due": "2026-12-06",
      "shipped": "2026-12-05",
      "ordered": 26,
      "fulfilled": 26
    },
    {
      "id": "SO-039",
      "warehouse": "E",
      "sku": "P-404",
      "created": "2026-12-08",
      "due": "2026-12-14",
      "shipped": null,
      "ordered": 39,
      "fulfilled": 0
    },
    {
      "id": "SO-040",
      "warehouse": "S",
      "sku": "P-101",
      "created": "2026-12-15",
      "due": "2026-12-22",
      "shipped": null,
      "ordered": 15,
      "fulfilled": 0
    },
    {
      "id": "SO-041",
      "warehouse": "S",
      "sku": "P-202",
      "created": "2026-12-22",
      "due": "2026-12-25",
      "shipped": "2026-12-27",
      "ordered": 28,
      "fulfilled": 28
    },
    {
      "id": "SO-042",
      "warehouse": "S",
      "sku": "P-303",
      "created": "2026-12-05",
      "due": "2026-12-09",
      "shipped": "2026-12-11",
      "ordered": 41,
      "fulfilled": 41
    },
    {
      "id": "SO-043",
      "warehouse": "S",
      "sku": "P-404",
      "created": "2026-12-12",
      "due": "2026-12-17",
      "shipped": "2026-12-16",
      "ordered": 17,
      "fulfilled": 16
    },
    {
      "id": "SO-044",
      "warehouse": "N",
      "sku": "P-202",
      "created": "2026-12-19",
      "due": "2026-12-25",
      "shipped": "2026-12-24",
      "ordered": 30,
      "fulfilled": 30
    },
    {
      "id": "SO-045",
      "warehouse": "N",
      "sku": "P-303",
      "created": "2026-12-02",
      "due": "2026-12-09",
      "shipped": "2026-12-08",
      "ordered": 43,
      "fulfilled": 43
    },
    {
      "id": "SO-046",
      "warehouse": "N",
      "sku": "P-404",
      "created": "2026-12-09",
      "due": "2026-12-12",
      "shipped": null,
      "ordered": 19,
      "fulfilled": 0
    },
    {
      "id": "SO-047",
      "warehouse": "E",
      "sku": "P-101",
      "created": "2026-12-16",
      "due": "2026-12-20",
      "shipped": null,
      "ordered": 32,
      "fulfilled": 0
    },
    {
      "id": "SO-048",
      "warehouse": "E",
      "sku": "P-202",
      "created": "2026-12-23",
      "due": "2026-12-28",
      "shipped": "2026-12-28",
      "ordered": 8,
      "fulfilled": 8
    },
    {
      "id": "SO-049",
      "warehouse": "E",
      "sku": "P-303",
      "created": "2026-12-06",
      "due": "2026-12-12",
      "shipped": "2026-12-14",
      "ordered": 21,
      "fulfilled": 21
    },
    {
      "id": "SO-050",
      "warehouse": "E",
      "sku": "P-404",
      "created": "2026-12-13",
      "due": "2026-12-20",
      "shipped": "2026-12-19",
      "ordered": 34,
      "fulfilled": 34
    },
    {
      "id": "SO-051",
      "warehouse": "S",
      "sku": "P-101",
      "created": "2026-12-20",
      "due": "2026-12-23",
      "shipped": "2026-12-22",
      "ordered": 10,
      "fulfilled": 9
    },
    {
      "id": "SO-052",
      "warehouse": "S",
      "sku": "P-202",
      "created": "2026-12-03",
      "due": "2026-12-07",
      "shipped": "2026-12-06",
      "ordered": 23,
      "fulfilled": 23
    },
    {
      "id": "SO-053",
      "warehouse": "S",
      "sku": "P-303",
      "created": "2026-12-10",
      "due": "2026-12-15",
      "shipped": null,
      "ordered": 36,
      "fulfilled": 0
    },
    {
      "id": "SO-054",
      "warehouse": "S",
      "sku": "P-404",
      "created": "2026-12-17",
      "due": "2026-12-23",
      "shipped": null,
      "ordered": 12,
      "fulfilled": 0
    },
    {
      "id": "SO-055",
      "warehouse": "N",
      "sku": "P-202",
      "created": "2026-12-24",
      "due": "2026-12-31",
      "shipped": "2026-12-28",
      "ordered": 25,
      "fulfilled": 24
    },
    {
      "id": "SO-056",
      "warehouse": "N",
      "sku": "P-303",
      "created": "2026-12-07",
      "due": "2026-12-10",
      "shipped": "2026-12-12",
      "ordered": 38,
      "fulfilled": 38
    },
    {
      "id": "SO-057",
      "warehouse": "N",
      "sku": "P-404",
      "created": "2026-12-14",
      "due": "2026-12-18",
      "shipped": "2026-12-17",
      "ordered": 14,
      "fulfilled": 14
    },
    {
      "id": "SO-058",
      "warehouse": "E",
      "sku": "P-101",
      "created": "2026-12-21",
      "due": "2026-12-26",
      "shipped": "2026-12-25",
      "ordered": 27,
      "fulfilled": 27
    },
    {
      "id": "SO-059",
      "warehouse": "E",
      "sku": "P-202",
      "created": "2026-12-04",
      "due": "2026-12-10",
      "shipped": "2026-12-09",
      "ordered": 40,
      "fulfilled": 39
    },
    {
      "id": "SO-060",
      "warehouse": "E",
      "sku": "P-303",
      "created": "2026-12-11",
      "due": "2026-12-18",
      "shipped": null,
      "ordered": 16,
      "fulfilled": 0
    },
    {
      "id": "SO-061",
      "warehouse": "E",
      "sku": "P-404",
      "created": "2026-12-18",
      "due": "2026-12-21",
      "shipped": null,
      "ordered": 29,
      "fulfilled": 0
    },
    {
      "id": "SO-062",
      "warehouse": "S",
      "sku": "P-101",
      "created": "2026-12-01",
      "due": "2026-12-05",
      "shipped": "2026-12-07",
      "ordered": 42,
      "fulfilled": 42
    },
    {
      "id": "SO-063",
      "warehouse": "S",
      "sku": "P-202",
      "created": "2026-12-08",
      "due": "2026-12-13",
      "shipped": "2026-12-15",
      "ordered": 18,
      "fulfilled": 17
    },
    {
      "id": "SO-064",
      "warehouse": "S",
      "sku": "P-303",
      "created": "2026-12-15",
      "due": "2026-12-21",
      "shipped": "2026-12-20",
      "ordered": 31,
      "fulfilled": 31
    },
    {
      "id": "SO-065",
      "warehouse": "S",
      "sku": "P-404",
      "created": "2026-12-22",
      "due": "2026-12-29",
      "shipped": "2026-12-28",
      "ordered": 44,
      "fulfilled": 44
    },
    {
      "id": "SO-066",
      "warehouse": "N",
      "sku": "P-202",
      "created": "2026-12-05",
      "due": "2026-12-08",
      "shipped": "2026-12-07",
      "ordered": 20,
      "fulfilled": 20
    },
    {
      "id": "SO-067",
      "warehouse": "N",
      "sku": "P-303",
      "created": "2026-12-12",
      "due": "2026-12-16",
      "shipped": null,
      "ordered": 33,
      "fulfilled": 0
    },
    {
      "id": "SO-068",
      "warehouse": "N",
      "sku": "P-404",
      "created": "2026-12-19",
      "due": "2026-12-24",
      "shipped": null,
      "ordered": 9,
      "fulfilled": 0
    },
    {
      "id": "SO-069",
      "warehouse": "E",
      "sku": "P-101",
      "created": "2026-12-02",
      "due": "2026-12-08",
      "shipped": "2026-12-10",
      "ordered": 22,
      "fulfilled": 22
    },
    {
      "id": "SO-070",
      "warehouse": "E",
      "sku": "P-202",
      "created": "2026-12-09",
      "due": "2026-12-16",
      "shipped": "2026-12-18",
      "ordered": 35,
      "fulfilled": 35
    },
    {
      "id": "SO-071",
      "warehouse": "E",
      "sku": "P-303",
      "created": "2026-12-16",
      "due": "2026-12-19",
      "shipped": "2026-12-18",
      "ordered": 11,
      "fulfilled": 10
    },
    {
      "id": "SO-072",
      "warehouse": "E",
      "sku": "P-404",
      "created": "2026-12-23",
      "due": "2026-12-27",
      "shipped": "2026-12-26",
      "ordered": 24,
      "fulfilled": 24
    },
    {
      "id": "SO-073",
      "warehouse": "S",
      "sku": "P-101",
      "created": "2026-12-06",
      "due": "2026-12-11",
      "shipped": "2026-12-10",
      "ordered": 37,
      "fulfilled": 37
    },
    {
      "id": "SO-074",
      "warehouse": "S",
      "sku": "P-202",
      "created": "2026-12-13",
      "due": "2026-12-19",
      "shipped": null,
      "ordered": 13,
      "fulfilled": 0
    },
    {
      "id": "SO-075",
      "warehouse": "S",
      "sku": "P-303",
      "created": "2026-12-20",
      "due": "2026-12-27",
      "shipped": null,
      "ordered": 26,
      "fulfilled": 0
    },
    {
      "id": "SO-076",
      "warehouse": "S",
      "sku": "P-404",
      "created": "2026-12-03",
      "due": "2026-12-06",
      "shipped": "2026-12-08",
      "ordered": 39,
      "fulfilled": 39
    },
    {
      "id": "SO-077",
      "warehouse": "N",
      "sku": "P-202",
      "created": "2026-12-10",
      "due": "2026-12-14",
      "shipped": "2026-12-16",
      "ordered": 15,
      "fulfilled": 15
    },
    {
      "id": "SO-078",
      "warehouse": "N",
      "sku": "P-303",
      "created": "2026-12-17",
      "due": "2026-12-22",
      "shipped": "2026-12-21",
      "ordered": 28,
      "fulfilled": 28
    },
    {
      "id": "SO-079",
      "warehouse": "N",
      "sku": "P-404",
      "created": "2026-12-24",
      "due": "2026-12-30",
      "shipped": "2026-12-28",
      "ordered": 41,
      "fulfilled": 40
    },
    {
      "id": "SO-080",
      "warehouse": "E",
      "sku": "P-101",
      "created": "2026-12-07",
      "due": "2026-12-14",
      "shipped": "2026-12-13",
      "ordered": 17,
      "fulfilled": 17
    },
    {
      "id": "SO-081",
      "warehouse": "E",
      "sku": "P-202",
      "created": "2026-12-14",
      "due": "2026-12-17",
      "shipped": null,
      "ordered": 30,
      "fulfilled": 0
    },
    {
      "id": "SO-082",
      "warehouse": "E",
      "sku": "P-303",
      "created": "2026-12-21",
      "due": "2026-12-25",
      "shipped": null,
      "ordered": 43,
      "fulfilled": 0
    },
    {
      "id": "SO-083",
      "warehouse": "E",
      "sku": "P-404",
      "created": "2026-12-04",
      "due": "2026-12-09",
      "shipped": "2026-12-11",
      "ordered": 19,
      "fulfilled": 18
    },
    {
      "id": "SO-084",
      "warehouse": "S",
      "sku": "P-101",
      "created": "2026-12-11",
      "due": "2026-12-17",
      "shipped": "2026-12-19",
      "ordered": 32,
      "fulfilled": 32
    },
    {
      "id": "SO-085",
      "warehouse": "S",
      "sku": "P-202",
      "created": "2026-12-18",
      "due": "2026-12-25",
      "shipped": "2026-12-24",
      "ordered": 8,
      "fulfilled": 8
    },
    {
      "id": "SO-086",
      "warehouse": "S",
      "sku": "P-303",
      "created": "2026-12-01",
      "due": "2026-12-04",
      "shipped": "2026-12-03",
      "ordered": 21,
      "fulfilled": 21
    },
    {
      "id": "SO-087",
      "warehouse": "S",
      "sku": "P-404",
      "created": "2026-12-08",
      "due": "2026-12-12",
      "shipped": "2026-12-11",
      "ordered": 34,
      "fulfilled": 33
    },
    {
      "id": "SO-088",
      "warehouse": "N",
      "sku": "P-202",
      "created": "2026-12-15",
      "due": "2026-12-20",
      "shipped": null,
      "ordered": 10,
      "fulfilled": 0
    },
    {
      "id": "SO-089",
      "warehouse": "N",
      "sku": "P-303",
      "created": "2026-12-22",
      "due": "2026-12-28",
      "shipped": null,
      "ordered": 23,
      "fulfilled": 0
    },
    {
      "id": "SO-090",
      "warehouse": "N",
      "sku": "P-404",
      "created": "2026-12-05",
      "due": "2026-12-12",
      "shipped": "2026-12-14",
      "ordered": 36,
      "fulfilled": 36
    },
    {
      "id": "SO-091",
      "warehouse": "E",
      "sku": "P-101",
      "created": "2026-12-12",
      "due": "2026-12-15",
      "shipped": "2026-12-17",
      "ordered": 12,
      "fulfilled": 11
    },
    {
      "id": "SO-092",
      "warehouse": "E",
      "sku": "P-202",
      "created": "2026-12-19",
      "due": "2026-12-23",
      "shipped": "2026-12-22",
      "ordered": 25,
      "fulfilled": 25
    },
    {
      "id": "SO-093",
      "warehouse": "E",
      "sku": "P-303",
      "created": "2026-12-02",
      "due": "2026-12-07",
      "shipped": "2026-12-06",
      "ordered": 38,
      "fulfilled": 38
    },
    {
      "id": "SO-094",
      "warehouse": "E",
      "sku": "P-404",
      "created": "2026-12-09",
      "due": "2026-12-15",
      "shipped": "2026-12-14",
      "ordered": 14,
      "fulfilled": 14
    },
    {
      "id": "SO-095",
      "warehouse": "S",
      "sku": "P-101",
      "created": "2026-12-16",
      "due": "2026-12-23",
      "shipped": null,
      "ordered": 27,
      "fulfilled": 0
    },
    {
      "id": "SO-096",
      "warehouse": "S",
      "sku": "P-202",
      "created": "2026-12-23",
      "due": "2026-12-26",
      "shipped": null,
      "ordered": 40,
      "fulfilled": 0
    },
    {
      "id": "SO-097",
      "warehouse": "S",
      "sku": "P-303",
      "created": "2026-12-06",
      "due": "2026-12-10",
      "shipped": "2026-12-12",
      "ordered": 16,
      "fulfilled": 16
    },
    {
      "id": "SO-098",
      "warehouse": "S",
      "sku": "P-404",
      "created": "2026-12-13",
      "due": "2026-12-18",
      "shipped": "2026-12-20",
      "ordered": 29,
      "fulfilled": 29
    },
    {
      "id": "SO-099",
      "warehouse": "N",
      "sku": "P-202",
      "created": "2026-12-20",
      "due": "2026-12-26",
      "shipped": "2026-12-25",
      "ordered": 42,
      "fulfilled": 41
    },
    {
      "id": "SO-100",
      "warehouse": "N",
      "sku": "P-303",
      "created": "2026-12-03",
      "due": "2026-12-10",
      "shipped": "2026-12-09",
      "ordered": 18,
      "fulfilled": 18
    }
  ],
  "inventory": [
    {
      "warehouse": "N",
      "sku": "P-101",
      "on_hand": 45,
      "reserved": 5,
      "daily_demand": 10
    },
    {
      "warehouse": "N",
      "sku": "P-202",
      "on_hand": 31,
      "reserved": 3,
      "daily_demand": 9
    },
    {
      "warehouse": "N",
      "sku": "P-303",
      "on_hand": 48,
      "reserved": 6,
      "daily_demand": 13
    },
    {
      "warehouse": "N",
      "sku": "P-404",
      "on_hand": 65,
      "reserved": 9,
      "daily_demand": 17
    },
    {
      "warehouse": "E",
      "sku": "P-101",
      "on_hand": 82,
      "reserved": 0,
      "daily_demand": 21
    },
    {
      "warehouse": "E",
      "sku": "P-202",
      "on_hand": 99,
      "reserved": 3,
      "daily_demand": 8
    },
    {
      "warehouse": "E",
      "sku": "P-303",
      "on_hand": 26,
      "reserved": 6,
      "daily_demand": 12
    },
    {
      "warehouse": "E",
      "sku": "P-404",
      "on_hand": 43,
      "reserved": 9,
      "daily_demand": 16
    },
    {
      "warehouse": "S",
      "sku": "P-101",
      "on_hand": 60,
      "reserved": 0,
      "daily_demand": 20
    },
    {
      "warehouse": "S",
      "sku": "P-202",
      "on_hand": 77,
      "reserved": 3,
      "daily_demand": 7
    },
    {
      "warehouse": "S",
      "sku": "P-303",
      "on_hand": 94,
      "reserved": 6,
      "daily_demand": 11
    },
    {
      "warehouse": "S",
      "sku": "P-404",
      "on_hand": 21,
      "reserved": 9,
      "daily_demand": 0
    }
  ]
};
if(typeof module!=="undefined" && module.exports) module.exports=data; else root.PerchData=data;
})(globalThis);
