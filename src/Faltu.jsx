    <Routes>
{/* ADMIN COMPONENTS */}
<Route path="/productcategory" element={<ProductCategory />} />



            {/* OTHER COMPONENTS */}
            {/* <Route path="/" element={<Home />} /> */}
            {/* <Route path="/register" element={<Home />} /> */}
            {/* <Route path="/login" element={<Home />} /> */}
            <Route path="/products" element={<Products />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/hairextension" element={<HairExtension />} />
            <Route path="/hairessential" element={<HairEssential />} />
            <Route path="/hairunit" element={<HairUnit />} />
            <Route path="/products/:hollowtwo" element={<DProductOne />} />
            <Route path="/order/:hollowthree" element={<DorderOne />} />
            <Route path="/query/:hollowfour" element={<DQueryOne />} />


            <Route path="/service" element={<ServicePage />} />
            <Route path="/queries" element={<ContactUs />} />

            <Route path="/blog" element={<Blog />} />
            <Route path="/refund" element={<Refund />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/users" element={<Users />} />

            <Route path="/payment" element={<Payment />} />
            <Route path="/hairdresser" element={<HairDresser />} />

            <Route path="/searchinput" element={<SearchInput />} />

            <Route path="/section" element={<Section />} />
            <Route path="/terms" element={<TermsService />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/contactus" element={<Contactus />} />

            <Route path="*" element={<Page404 />} />

            {/* koi aisa link ho jo /product/yahan jo bhi ho-- araha ho to dproductone pe kholna usko */}

          </Routes>
