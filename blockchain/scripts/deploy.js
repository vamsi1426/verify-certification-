import hre from "hardhat";

async function main() {
    const VerifyCert = await hre.ethers.getContractFactory("VerifyCert");
    const verifyCert = await VerifyCert.deploy();

    await verifyCert.waitForDeployment();

    console.log(`VerifyCert deployed to ${await verifyCert.getAddress()}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
