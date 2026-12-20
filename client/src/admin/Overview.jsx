export default function Overview() {
    return(
        <>
        <section aria-label="Revenue">
            <h2>Revenue</h2>
            {/* daily, weekly, monthly, yearly*/}
        </section>

        <section aria-label="best-sale">
            <h2>Today's best sale</h2>
            {/* trend, day/weekly/monthly/yearly option, CSV download*/}
        </section>

        <section>
            <h2>Reserve orders</h2>
            {/* customer names and items*/}
        </section>

        <section>
            <h2>Inventory alerts</h2>
            {/* low or zero stock*/}
        </section>  
        </>
    );
}