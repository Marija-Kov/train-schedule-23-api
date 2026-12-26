const test = require("node:test")
const assert = require("node:assert")
const {
  batajnicaOvca,
  ovcaZemunResnikLazarevac,
  stationNamesDisplayMap,
  shape
} = require("../index.js");

test("generate matrix and overwrite non-temporal markers", async (t) => {
  
  await t.test("should create the matrix correctly for Batajnica-Ovca", async (t) => {
    const data = shape.default.overwriteNonTemporalMarkers(
      shape.default.generateMatrix(batajnicaOvca.timetableDataDirection1)
    );
    
    await t.test("should write correct data for batajnica", (t) => {
      assert(data[0].join(",") === "5.39,6.12,6.40,7.12,7.46,n/a,9.40,9.56,10.15,11.11,11.44,13.11,13.42,14.41,15.11,15.42,16.11,16.44,17.27,18.12,18.47,19.11,20.14,21.12,21.30,22.42")
    })
  
    await t.test("should write correct data for kamendin", (t) => {
      assert(data[1].join(",") === "5.43,6.16,6.45,7.16,7.50,n/a,9.45,10.00,10.19,11.15,11.48,13.15,13.46,14.45,15.15,15.46,16.15,16.48,17.30,18.16,18.51,19.16,20.18,21.16,21.34,22.46")
    })
    
    await t.test("should write correct data for zemunsko polje", (t) => {
      assert(data[2].join(",") === "5.46,6.19,6.47,7.19,7.53,n/a,9.47,10.03,10.22,11.18,11.51,13.18,13.49,14.48,15.18,15.49,16.18,16.51,17.32,18.19,18.54,19.18,20.21,21.19,21.37,22.49")
    })
    
    await t.test("should write correct data for altina", (t) => {
      assert(data[3].join(",") === "5.48,6.21,6.49,7.21,7.55,n/a,9.49,10.05,10.24,11.20,11.53,13.20,13.51,14.50,15.20,15.51,16.20,16.53,17.34,18.21,18.56,19.20,20.23,21.21,21.39,22.51")
    })
    
    await t.test("should write correct data for zemun", (t) => {
      assert(data[4].join(",") === "5.52,6.25,6.53,7.25,7.58,n/a,9.53,10.09,10.28,11.24,11.57,13.24,13.55,14.54,15.24,15.55,16.24,16.57,17.38,18.25,18.59,19.24,20.27,21.24,21.42,22.54")
    })
    
    await t.test("should write correct data for tosin bunar", (t) => {
      assert(data[5].join(",") === "5.56,6.29,6.57,7.29,8.02,n/a,9.57,10.13,10.32,11.28,12.01,13.28,13.59,14.58,15.28,15.59,16.28,17.01,17.41,18.29,19.03,19.28,20.31,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for novi beograd", (t) => {
      assert(data[6].join(",") === "n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for beograd centar", (t) => {
      assert(data[7].join(",") === "6.06,6.39,7.08,7.39,8.11,8.36,10.07,10.23,10.41,11.38,12.11,13.38,14.09,15.08,15.38,16.09,16.37,17.11,17.51,18.39,19.11,19.38,20.41,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for karadjordjev park", (t) => {
      assert(data[8].join(",") === "6.09,6.42,7.12,7.42,8.14,8.39,10.10,10.26,10.44,11.41,12.14,13.41,14.12,15.11,15.41,16.12,16.40,17.14,17.54,18.42,19.14,19.41,20.44,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for vukov spomenik", (t) => {
      assert(data[9].join(",") === "6.13,6.46,7.15,7.46,8.17,8.42,10.13,10.29,10.47,11.45,12.18,13.45,14.16,15.14,15.45,16.16,16.43,17.18,17.57,18.45,19.17,19.45,20.48,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for pancevacki most", (t) => {
      assert(data[10].join(",") === "6.16,6.49,7.20,7.49,8.21,8.45,10.17,10.33,10.51,11.48,12.21,13.48,14.19,15.17,15.48,16.19,16.46,17.21,18.01,18.48,19.21,19.48,20.51,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for krnjaca most", (t) => {
      assert(data[11].join(",") === "6.20,6.53,7.24,7.53,8.25,8.49,10.21,10.37,10.55,11.52,12.25,13.52,14.23,15.21,15.52,16.23,16.50,17.25,18.05,18.52,19.25,19.52,20.55,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for krnjaca ukr", (t) => {
      assert(data[12].join(",") === "6.23,6.56,7.26,7.56,8.28,8.52,10.23,10.39,10.57,11.55,12.28,13.55,14.26,15.24,15.55,16.26,16.53,17.28,18.07,18.54,19.27,19.55,20.58,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for sebes", (t) => {
      assert(data[13].join(",") === "6.25,6.58,7.29,7.58,8.30,8.54,10.26,10.42,11.00,11.57,12.31,13.58,14.28,15.26,15.57,16.28,16.55,17.30,18.10,18.57,19.30,19.57,21.00,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for ovca", (t) => {
      assert(data[14].join(",") === "6.28,7.01,7.32,8.01,8.33,8.58,10.29,10.45,11.03,12.00,12.34,14.01,14.31,15.29,16.00,16.31,16.59,17.33,18.13,19.00,19.33,20.00,21.03,n/a,n/a,n/a")
    })
  });
  
  await t.test("should create the matrix correctly for Ovca-Batajnica", async (t) => {
    const data = shape.default.overwriteNonTemporalMarkers(
      shape.default.generateMatrix(batajnicaOvca.timetableDataDirection2)
    );
    
    await t.test("should write correct data for ovca", (t) => {
      assert(data[0].join(",") === "5.42,6.42,7.10,7.51,8.25,8.40,9.52,10.21,10.56,11.21,12.23,13.11,13.51,14.41,15.10,15.52,16.26,16.42,17.12,18.56,19.14,19.41,20.25,21.25,21.52,22.26")
    })
    
    await t.test("should write correct data for sebes", (t) => {
      assert(data[1].join(",") === "5.45,6.45,7.13,7.54,8.28,8.43,9.55,10.24,10.59,11.24,12.26,13.14,13.55,14.44,15.13,15.55,16.29,16.45,17.15,18.59,19.17,19.44,20.28,21.28,21.55,22.29")
    })
    
    await t.test("should write correct data for krnjaca ukr", (t) => {
      assert(data[2].join(",") === "5.49,6.49,7.17,7.58,8.32,8.47,9.59,10.28,11.03,11.28,12.30,13.18,13.58,14.48,15.17,15.59,16.33,16.49,17.19,19.03,19.20,19.48,20.32,21.32,21.59,22.32")
    })
    
    await t.test("should write correct data for krnjaca most", (t) => {
      assert(data[3].join(",") === "5.51,6.51,7.19,8.00,8.34,8.49,10.01,10.30,11.05,11.30,12.32,13.20,14.00,14.50,15.19,16.01,16.35,16.51,17.21,19.05,19.23,19.50,20.34,21.34,22.01,22.35")
    })
    
    await t.test("should write correct data for pancevacki most", (t) => {
      assert(data[4].join(",") === "5.56,6.56,7.24,8.05,8.39,8.54,10.06,10.35,11.10,11.35,12.37,13.25,14.05,14.55,15.24,16.06,16.40,16.56,17.26,19.10,19.27,19.55,20.39,21.39,22.06,22.39")
    })
    
    await t.test("should write correct data for vukov spomenik", (t) => {
      assert(data[5].join(",") === "5.59,6.59,7.27,8.08,8.42,8.57,10.09,10.38,11.13,11.38,12.40,13.28,14.08,14.58,15.27,16.09,16.43,16.59,17.29,19.13,19.30,19.58,20.42,21.42,22.09,22.43")
    })
    
    await t.test("should write correct data for karadjordjev park", (t) => {
      assert(data[6].join(",") === "6.03,7.03,7.31,8.12,8.46,9.01,10.13,10.42,11.17,11.42,12.44,13.32,14.12,15.02,15.31,16.13,16.47,17.03,17.33,19.17,19.33,20.02,20.46,21.46,22.13,22.46")
    })
    
    await t.test("should write correct data for beograd centar", (t) => {
      assert(data[7].join(",") === "6.06,7.06,7.34,8.14,8.49,9.04,10.16,10.45,11.21,11.45,12.47,13.35,14.15,15.05,15.34,16.16,16.51,17.05,17.36,19.20,19.36,20.05,20.49,21.49,22.16,22.49")
    })
    
    await t.test("should write correct data for novi beograd", (t) => {
      assert( data[8].join(",") === "n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for tosin bunar", (t) => {
      assert(data[9].join(",") === "6.14,7.13,7.43,n/a,8.58,9.13,10.25,10.54,11.29,11.54,12.56,13.44,14.24,15.14,15.43,16.24,16.58,17.13,17.43,19.29,19.44,20.14,20.58,21.58,22.25,22.58")
    })
    
    await t.test("should write correct data for zemun", (t) => {
      assert(data[10].join(",") === "6.18,7.17,7.47,n/a,9.02,9.17,10.29,10.58,11.32,11.56,13.00,13.48,14.28,15.17,15.47,16.28,17.02,17.17,17.47,19.32,19.47,20.17,21.02,22.02,22.28,23.00")
    })
    
    await t.test("should write correct data for altina", (t) => {
      assert(data[11].join(",") === "6.21,7.20,7.50,n/a,9.05,9.20,10.32,11.01,11.35,n/a,13.03,13.51,14.31,15.20,15.50,16.31,17.05,17.20,17.50,19.35,n/a,20.20,21.05,22.05,n/a,n/a")
    })
    
    await t.test("should write correct data for zemunsko polje", (t) => {
      assert(data[12].join(",") === "6.23,7.22,7.52,n/a,9.07,9.22,10.34,11.03,11.37,n/a,13.05,13.53,14.33,15.22,15.52,16.33,17.07,17.21,17.52,19.37,n/a,20.22,21.07,22.07,n/a,n/a")
    })
    
    await t.test("should write correct data for kamendin", (t) => {
      assert(data[13].join(",") === "6.25,7.24,7.54,n/a,9.09,9.24,10.36,11.05,11.39,n/a,13.07,13.55,14.35,15.24,15.54,16.35,17.09,17.23,17.54,19.39,n/a,20.24,21.09,22.09,n/a,n/a")
    })
    
    await t.test("should write correct data for batajnica", (t) => {
      assert(data[14].join(",") === "6.29,7.28,7.58,n/a,9.13,9.28,10.40,11.09,11.43,n/a,13.11,13.59,14.39,15.28,15.58,16.39,17.13,17.27,17.58,19.43,n/a,20.28,21.13,22.13,n/a,n/a")
    })
  });

  await t.test("should create the matrix correctly for Ovca(-Zemun)-Resnik-Lazarevac", async (t) => {
    const data = shape.default.overwriteNonTemporalMarkers(
      shape.default.generateMatrix(ovcaZemunResnikLazarevac.timetableDataDirection1)
    );

    await t.test("should write correct data for ovca", (t) => {
      assert(data[0].join(",") === "n/a,5.25,5.54,7.35,7.42,8.20,9.10,n/a,11.02,n/a,11.55,12.40,14.00,14.22,15.21,16.12,n/a,16.36,17.30,18.05,18.29,19.05,19.58,20.20,22.20,22.26")
    })
    
    await t.test("should write correct data for sebes", (t) => {
      assert(data[1].join(",") === "n/a,5.28,5.57,7.38,7.46,8.23,9.13,n/a,11.05,n/a,11.58,12.43,14.03,14.25,15.25,16.15,n/a,16.39,17.33,18.08,18.33,19.08,20.01,20.23,22.23,22.29")
    })
    
    await t.test("should write correct data for krnjaca ukr", (t) => {
      assert(data[2].join(",") === "n/a,5.31,6.00,7.42,7.49,8.26,9.16,n/a,11.08,n/a,12.01,12.46,14.06,14.28,15.28,16.18,n/a,16.42,17.36,18.11,18.36,19.11,20.04,20.27,22.26,22.32")
    })
    
    await t.test("should write correct data for krnjaca most", (t) => {
      assert(data[3].join(",") === "n/a,5.34,6.03,7.44,7.51,8.29,9.19,n/a,11.11,n/a,12.03,12.49,14.09,14.31,15.31,16.21,n/a,16.45,17.39,18.14,18.38,19.14,20.07,20.29,22.29,22.35")
    })
    
    await t.test("should write correct data for pancevacki most", (t) => {
      assert(data[4].join(",") === "n/a,5.38,6.07,7.48,7.55,8.33,9.23,n/a,11.15,n/a,12.08,12.53,14.13,14.35,15.35,16.25,n/a,16.49,17.43,18.18,18.43,19.18,20.11,20.33,22.33,22.39")
    })
    
    await t.test("should write correct data for vukov spomenik", (t) => {
      assert(data[5].join(",") === "n/a,5.41,6.10,7.51,7.59,8.36,9.26,n/a,11.18,n/a,12.11,12.56,14.16,14.38,15.38,16.28,n/a,16.52,17.46,18.21,18.46,19.21,20.14,20.36,22.36,22.43")
    })
    
    await t.test("should write correct data for karadjordjev park", (t) => {
      assert(data[6].join(",") === "n/a,5.45,6.13,7.54,8.02,8.39,9.29,n/a,11.21,n/a,12.14,12.59,14.19,14.41,15.42,16.31,n/a,16.55,17.49,18.24,18.50,19.24,20.17,20.39,22.39,22.46")
    })
    
    await t.test("should write correct data for zemun", (t) => {
      assert(data[7].join(",") === "4.09,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,23.00")
    })
    
    await t.test("should write correct data for tosin bunar", (t) => {
      assert(data[8].join(",") === "4.13,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for novi beograd", (t) => {
      assert(data[9].join(",") === "n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for beograd centar", (t) => {
      assert(data[10].join(",") === "4.20,n/a,n/a,n/a,n/a,n/a,n/a,10.32,n/a,11.42,n/a,n/a,n/a,n/a,n/a,n/a,16.20,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for rakovica", (t) => {
      assert(data[11].join(",") === "4.31,5.54,6.23,8.05,8.13,8.49,9.39,10.42,11.31,11.52,12.24,13.09,14.29,14.51,15.52,16.41,16.29,17.05,17.59,18.34,18.58,19.34,20.27,20.50,22.49,n/a")
    })
    
    await t.test("should write correct data for knezevac", (t) => {
      assert(data[12].join(",") === "4.34,5.58,6.27,8.08,8.16,8.53,9.43,10.46,11.35,11.56,12.28,13.13,14.33,14.55,15.56,16.45,16.33,17.09,18.03,18.38,19.02,19.38,20.31,20.53,22.53,n/a")
    })
    
    await t.test("should write correct data for kijevo staj", (t) => {
      assert(data[13].join(",") === "4.36,6.00,6.29,8.10,8.18,8.55,9.45,10.47,11.37,11.57,12.30,13.15,14.35,14.57,15.58,16.47,16.35,17.11,18.05,18.40,19.04,19.40,20.33,20.55,22.55,n/a")
    })
    
    await t.test("should write correct data for resnik", (t) => {
      assert(data[14].join(",") === "4.40,6.04,6.32,8.13,8.22,8.58,9.48,10.51,11.40,12.01,12.38,13.18,14.38,15.00,16.02,16.50,16.39,17.14,18.08,18.43,19.08,19.43,20.36,20.58,22.58,n/a")
    })
    
    await t.test("should write correct data for bela reka", (t) => {
      assert(data[15].join(",") === "4.48,6.11,n/a,n/a,8.29,n/a,n/a,n/a,n/a,n/a,12.47,n/a,n/a,n/a,16.08,n/a,16.47,n/a,n/a,n/a,19.15,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for barajevo ukr", (t) => {
      assert(data[16].join(",") === "n/a,6.40,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,19.32,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for barajevo centar", (t) => {
      assert(data[17].join(",") === "4.57,6.43,n/a,n/a,8.46,n/a,n/a,n/a,n/a,n/a,12.57,n/a,n/a,n/a,16.29,n/a,16.56,n/a,n/a,n/a,19.36,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for veliki borak", (t) => {
      assert(data[18].join(",") === "5.02,6.53,n/a,n/a,8.52,n/a,n/a,n/a,n/a,n/a,13.02,n/a,n/a,n/a,16.35,n/a,17.01,n/a,n/a,n/a,19.41,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for leskovac kolubarski", (t) => {
      assert(data[19].join(",") === "5.06,6.58,n/a,n/a,8.56,n/a,n/a,n/a,n/a,n/a,13.06,n/a,n/a,n/a,16.39,n/a,17.06,n/a,n/a,n/a,19.45,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for stepojevac", (t) => {
      assert(data[20].join(",") === "5.10,7.01,n/a,n/a,8.59,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,17.09,n/a,n/a,n/a,19.49,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for vreoci", (t) => {
      assert(data[21].join(",") === "5.16,7.07,n/a,n/a,9.14,n/a,n/a,n/a,n/a,n/a,13.15,n/a,n/a,n/a,16.48,n/a,17.20,n/a,n/a,n/a,19.55,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for lazarevac", (t) => {
      assert(data[22].join(",") === "5.22,7.20,n/a,n/a,9.21,n/a,n/a,n/a,n/a,n/a,13.22,n/a,n/a,n/a,16.54,n/a,17.26,n/a,n/a,n/a,20.01,n/a,n/a,n/a,n/a,n/a")
    })
  })
  
  await t.test("should create the matrix correctly for Lazarevac-Resnik(-Zemun)-Ovca)", async (t) => {
    const data = shape.default.overwriteNonTemporalMarkers(
      shape.default.generateMatrix(ovcaZemunResnikLazarevac.timetableDataDirection2)
    );
    
    await t.test("should write correct data for lazarevac", (t) => {
      assert(data[0].join(",") === "n/a,5.40,5.55,n/a,7.50,n/a,n/a,n/a,n/a,11.25,n/a,n/a,n/a,14.07,n/a,n/a,n/a,n/a,17.10,n/a,n/a,19.02,n/a,20.30,n/a")
    })
    
    await t.test("should write correct data for vreoci", (t) => {
      assert(data[1].join(",") === "n/a,5.47,6.02,n/a,7.56,n/a,n/a,n/a,n/a,11.31,n/a,n/a,n/a,14.14,n/a,n/a,n/a,n/a,17.16,n/a,n/a,19.09,n/a,20.37,n/a")
    })
    
    await t.test("should write correct data for stepojevac", (t) => {
      assert(data[2].join(",") === "n/a,5.53,6.07,n/a,8.11,n/a,n/a,n/a,n/a,11.47,n/a,n/a,n/a,14.20,n/a,n/a,n/a,n/a,17.40,n/a,n/a,19.14,n/a,20.42,n/a")
    })
    
    await t.test("should write correct data for leskovac kolubarski", (t) => {
      assert(data[3].join(",") === "n/a,5.56,6.10,n/a,8.14,n/a,n/a,n/a,n/a,11.51,n/a,n/a,n/a,14.23,n/a,n/a,n/a,n/a,17.43,n/a,n/a,19.17,n/a,20.45,n/a")
    })
    
    await t.test("should write correct data for veliki borak", (t) => {
      assert(data[4].join(",") === "n/a,6.01,6.15,n/a,8.19,n/a,n/a,n/a,n/a,11.56,n/a,n/a,n/a,14.28,n/a,n/a,n/a,n/a,17.48,n/a,n/a,19.22,n/a,20.56,n/a")
    })

    await t.test("should write correct data for barajevo centar", (t) => {
      assert(data[5].join(",") === "n/a,6.06,6.20,n/a,8.25,n/a,n/a,n/a,n/a,12.01,n/a,n/a,n/a,14.33,n/a,n/a,n/a,n/a,17.54,n/a,n/a,19.28,n/a,21.02,n/a")
    })

    await t.test("should write correct data for barajevo ukr", (t) => {
      assert(data[6].join(",") === "n/a,6.09,n/a,n/a,n/a,n/a,n/a,n/a,n/a,12.05,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,17.57,n/a,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for bela reka", (t) => {
      assert(data[7].join(",") === "n/a,6.16,6.28,n/a,8.34,n/a,n/a,n/a,n/a,12.13,n/a,n/a,n/a,14.42,n/a,n/a,n/a,n/a,18.05,n/a,n/a,19.36,n/a,21.11,n/a")
    })
    
    await t.test("should write correct data for resnik", (t) => {
      assert(data[8].join(",") === "5.40,6.26,6.40,7.18,8.43,9.15,10.00,11.07,11.40,12.21,12.50,14.10,14.30,14.50,15.15,15.30,17.05,17.30,18.14,18.45,19.10,19.51,21.10,21.20,21.36")
    })
    
    await t.test("should write correct data for kijevo staj", (t) => {
      assert(data[9].join(",") === "5.43,6.30,6.43,7.21,8.46,9.18,10.03,11.10,11.43,12.24,12.53,14.13,14.33,14.54,15.18,15.33,17.08,17.33,18.17,18.48,19.13,19.55,21.13,21.24,21.39")
    })
    
    await t.test("should write correct data for knezevac", (t) => {
      assert(data[10].join(",") === "5.45,6.33,6.45,7.23,8.47,9.20,10.05,11.11,11.44,12.26,12.55,14.15,14.35,14.56,15.20,15.35,17.10,17.35,18.19,18.50,19.15,19.57,21.15,21.25,21.41")
    })
    
    await t.test("should write correct data for rakovica", (t) => {
      assert(data[11].join(",") === "5.50,6.39,6.49,7.28,8.52,9.25,10.09,11.16,11.49,12.31,13.00,14.20,14.40,15.01,15.25,15.40,17.15,17.40,18.24,18.54,19.20,20.02,21.20,21.30,21.46")
    })
    
    await t.test("should write correct data for beograd centar", (t) => {
      assert(data[12].join(",") === "n/a,n/a,n/a,n/a,n/a,n/a,10.18,11.25,n/a,n/a,n/a,n/a,n/a,15.10,n/a,n/a,n/a,n/a,n/a,n/a,n/a,20.11,n/a,21.39,n/a")
    })
    
    await t.test("should write correct data for novi beograd", (t) => {
      assert(data[13].join(",") === "n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for tosin bunar", (t) => {
      assert(data[14].join(",") === "n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for zemun", (t) => {
      assert(data[15].join(",") === "n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a,n/a")
    })
    
    await t.test("should write correct data for karadjordjev park", (t) => {
      assert(data[16].join(",") === "5.58,6.49,6.58,7.37,9.01,9.33,n/a,n/a,11.58,12.41,13.08,14.28,14.48,n/a,15.33,15.48,17.23,17.48,18.32,19.03,19.28,n/a,21.28,n/a,21.54")
    })
    
    await t.test("should write correct data for vukov spomenik", (t) => {
      assert(data[17].join(",") === "6.01,6.52,7.01,7.40,9.04,9.36,n/a,n/a,12.01,12.44,13.11,14.31,14.51,n/a,15.36,15.51,17.26,17.51,18.35,19.06,19.31,n/a,21.31,n/a,21.57")
    })
    
    await t.test("should write correct data for pancevacki most", (t) => {
      assert(data[18].join(",") === "6.04,6.56,7.04,7.42,9.06,9.39,n/a,n/a,12.04,12.47,13.14,14.34,14.54,n/a,15.39,15.54,17.29,17.54,18.38,19.09,19.34,n/a,21.34,n/a,22.00")
    })

    await t.test("should write correct data for krnjaca most", (t) => {
      assert(data[19].join(",") === "6.07,7.00,7.07,7.45,9.10,9.42,n/a,n/a,12.07,12.51,13.17,14.37,14.57,n/a,15.42,15.57,17.32,17.57,18.41,19.12,19.37,n/a,21.37,n/a,22.03")
    })
    
    await t.test("should write correct data for krnjaca ukr", (t) => {
      assert(data[20].join(",") === "6.10,7.02,7.09,7.48,9.12,9.45,n/a,n/a,12.09,12.53,13.20,14.40,15.00,n/a,15.45,16.00,17.35,18.00,18.43,19.15,19.40,n/a,21.40,n/a,22.06")
    })
    
    await t.test("should write correct data for sebes", (t) => {
      assert(data[21].join(",") === "6.12,7.05,7.12,7.50,9.14,9.47,n/a,n/a,12.12,12.55,13.22,14.42,15.02,n/a,15.47,16.02,17.37,18.02,18.46,19.17,19.42,n/a,21.42,n/a,22.08")
    })
    
    await t.test("should write correct data for ovca", (t) => {
      console.log(data[22].join(","))
      assert(data[22].join(",") === "6.15,7.07,7.14,7.53,9.17,9.50,n/a,n/a,12.15,12.58,13.25,14.45,15.05,n/a,15.50,16.05,17.40,18.05,18.48,19.20,19.45,n/a,21.45,n/a,22.11")
    })
  })

});

// test("trainsData()", async (t) => {
//   const data = shape.default.trainsData(batajnicaOvca);

//   function getItinerary(trainId) {
//     return data.filter((train) => train.id === trainId)[0].itinerary;
//   }
  
//   await t.test("should write correct itinerary for", async (t) => {
    
//     await t.test("8003", (t) => {
//       const i = getItinerary(8003);

//       assert(i.length === 15)
//       assert(i[0].station === "batajnica")
//       assert(i[0].time === 6.3)
//       assert(i[14].station === "ovca")
//       assert(i[14].time === 7.18)
//     });

//     await t.test("8004", async (t) => {
//       const i = getItinerary(8004);

//       assert(i.length === 15)
//       assert(i[0].station === "ovca")
//       assert(i[0].time === 6.4)
//       assert(i[10].station === "zemun")
//       assert(i[10].time === 7.17)
//     });
//   });
// });

// test("stationsData()", async (t) => {
//   const data = shape.default.stationsData(
//     batajnicaOvca.stationNames,
//     Object.keys(stationNamesDisplayMap),
//     shape.default.trainsData(
//       batajnicaOvca.trainIdsDirection1,
//       batajnicaOvca.trainIdsDirection2,
//       batajnicaOvca.serviceFrequencyDirection1,
//       batajnicaOvca.serviceFrequencyDirection2,
//       batajnicaOvca.stationNames,
//       shape.default.overwriteNonTemporalMarkers(
//         shape.default.generateMatrix(batajnicaOvca.timetableDataDirection1)
//       ),
//       shape.default.overwriteNonTemporalMarkers(
//         shape.default.generateMatrix(batajnicaOvca.timetableDataDirection2)
//       )
//     )
//   );

//   await t.test("should write all stations correctly", async (t) => {
//     function checkStopsAt(stationName, targetDeparturesCount, earliest, latest) {
//         assert(data[stationName].departures.length === targetDeparturesCount)
//         assert(data[stationName].departures[0].time === earliest)
//         assert(data[stationName].departures[targetDeparturesCount - 1].time === latest)
//     }
//     await t.test("batajnica", (t) => {
//       checkStopsAt("batajnica", 47, 6.00, 21.58); //??
//     })
//     await t.test("kamendin", (t) => {
//       checkStopsAt("kamendin", 47, 6.04, 21.54);
//     })
//     await t.test("zemunsko polje", (t) => {
//       checkStopsAt("zemunsko polje", 47, 6.06, 21.52);
//     })
//     await t.test("altina", (t) => {
//       checkStopsAt("altina", 47, 6.08, 21.50);
//     })
//     await t.test("zemun", (t) => {
//       checkStopsAt("zemun", 54, 3.44, 23.11);
//     })
//     await t.test("tosin bunar", (t) => {
//       checkStopsAt("tosin bunar", 54, 3.47, 23.08);
//     })
//     await t.test("novi beograd", (t) => {
//       checkStopsAt("novi beograd", 54, 3.49, 23.05);
//     })
//     await t.test("beograd centar", (t) => {
//       checkStopsAt("beograd centar", 55, 3.54, 23.01);
//     })
//     await t.test("karadjordjev park", (t) => {
//       checkStopsAt("karadjordjev park", 51, 6.27, 22.58);
//     })
//     await t.test("vukov spomenik", (t) => {
//       checkStopsAt("vukov spomenik", 51, 6.31, 22.54);
//     })
//     await t.test("pancevacki most", (t) => {
//       checkStopsAt("pancevacki most", 51, 6.35, 22.51);
//     })
//     await t.test("krnjaca most", (t) => {
//       checkStopsAt("krnjaca most", 51, 6.39, 22.45);
//     })
//     await t.test("krnjaca ukr", (t) => {
//       checkStopsAt("krnjaca ukr", 51, 6.42, 22.43);
//     })
//     await t.test("sebes", (t) => {
//       checkStopsAt("sebes", 51, 6.45, 22.39);
//     })
//     await t.test("ovca", (t) => {
//       checkStopsAt("ovca", 51, 6.48, 22.35);
//     })
//   });
// });
